/**
界面上有三个输入框，分别对应 X,Y,Z 的值，请实现 {@link Q1.onGenerateBtnClick} 函数，生成一个 10 × 10 的可控随机矩阵，并显示到界面上，矩阵要求如下：
1. {@link COLORS} 中预定义了 5 种颜色
2. 每个点可选 5 种颜色中的 1 种
3. 按照从左到右，从上到下的顺序，依次为每个点生成颜色，(0, 0)为左上⻆点，(9, 9)为右下⻆点，(0, 9)为右上⻆点
4. 点(0, 0)随机在 5 种颜色中选取
5. 其他各点的颜色计算规则如下，设目标点坐标为(m, n）：
    a. (m, n - 1)所属颜色的概率为基准概率加 X%
    b. (m - 1, n)所属颜色的概率为基准概率加 Y%
    c. 如果(m, n - 1)和(m - 1, n)同色，则该颜色的概率为基准概率加 Z%
    d. 其他颜色平分剩下的概率
*/

const { ccclass, property } = cc._decorator;

const COLORS = [
    cc.Color.RED,
    cc.Color.GREEN,
    cc.Color.BLUE,
    cc.Color.YELLOW,
    cc.Color.ORANGE,
];

// 每个格子的大小
const GRID_ITEM_SIZE = 60;

@ccclass
export default class Q1 extends cc.Component {

    @property(cc.EditBox)
    private xEditBox: cc.EditBox = null;

    @property(cc.EditBox)
    private yEditBox: cc.EditBox = null;

    @property(cc.EditBox)
    private zEditBox: cc.EditBox = null;

    @property(cc.Node)
    private gridRootNode: cc.Node = null;

    @property(cc.Prefab)
    private gridItemPrefab: cc.Prefab = null;

    public onGenerateBtnClick() {
        // TODO: 请在此处开始作答
        const x = parseFloat(this.xEditBox.string) || 0;
        const y = parseFloat(this.yEditBox.string) || 0;
        const z = parseFloat(this.zEditBox.string) || 0;

        const SIZE = 10;
        const BASE_PROB = 20;
        const colorIndices: number[][] = [];

        for (let m = 0; m < SIZE; m++) {
            colorIndices[m] = [];
            for (let n = 0; n < SIZE; n++) {
                if (m === 0 && n === 0) {
                    colorIndices[m][n] = Math.floor(Math.random() * COLORS.length);
                } else {
                    colorIndices[m][n] = this.pickColorIndex(m, n, colorIndices, x, y, z, BASE_PROB);
                }
            }
        }

        this.gridRootNode.removeAllChildren();

        const halfGrid = (SIZE * GRID_ITEM_SIZE) / 2;
        for (let m = 0; m < SIZE; m++) {
            for (let n = 0; n < SIZE; n++) {
                const item = cc.instantiate(this.gridItemPrefab);
                item.parent = this.gridRootNode;
                item.setPosition(
                    -halfGrid + n * GRID_ITEM_SIZE + GRID_ITEM_SIZE / 2,
                    halfGrid - m * GRID_ITEM_SIZE - GRID_ITEM_SIZE / 2
                );
                item.color = COLORS[colorIndices[m][n]];
            }
        }
    }

    private pickColorIndex(
        m: number, n: number, grid: number[][],
        x: number, y: number, z: number, baseProb: number
    ): number {
        const probs = new Array(COLORS.length).fill(0);
        const boosted = new Set<number>();

        const leftColor = n > 0 ? grid[m][n - 1] : -1;
        const topColor = m > 0 ? grid[m - 1][n] : -1;

        if (leftColor >= 0 && topColor >= 0 && leftColor === topColor) {
            probs[leftColor] = baseProb + z;
            const remaining = 100 - probs[leftColor];
            for (let i = 0; i < COLORS.length; i++) {
                if (i !== leftColor) {
                    probs[i] = remaining / (COLORS.length - 1);
                }
            }
        } else {
            let usedProb = 0;
            if (leftColor >= 0) {
                probs[leftColor] = baseProb + x;
                boosted.add(leftColor);
                usedProb += probs[leftColor];
            }
            if (topColor >= 0) {
                probs[topColor] = baseProb + y;
                boosted.add(topColor);
                usedProb += probs[topColor];
            }
            const otherCount = COLORS.length - boosted.size;
            const remaining = 100 - usedProb;
            for (let i = 0; i < COLORS.length; i++) {
                if (!boosted.has(i)) {
                    probs[i] = remaining / otherCount;
                }
            }
        }

        const rand = Math.random() * 100;
        let acc = 0;
        for (let i = 0; i < COLORS.length; i++) {
            acc += probs[i];
            if (rand < acc) {
                return i;
            }
        }
        return COLORS.length - 1;
    }
}

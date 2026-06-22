/*
请仔细观察根目录中提供的知名消除游戏 Candy Crush 录屏中，选关界面对话框 Play 按钮的动画效果，请复刻这一效果，使用代码实现或者 Animation 均可，动画包括：
- 按钮出现
- 按钮按下
- 按钮弹起
*/

const { ccclass, property } = cc._decorator;

@ccclass
export default class Q3 extends cc.Component {
    @property(cc.Node)
    private playNode: cc.Node = null;
    protected start(): void {
        this.playNode.scaleX = 0;
        this.playNode.scaleY = 0;
    }

    private onShowBtnClick() {
        // TODO: 请在此处开始作答
        this.btnShowAnimation();
        this.scheduleOnce(() => {
            this.btnClickDownAni();
            this.scheduleOnce(() => {
                this.btnClickUpAni();
            }, 2)
        }, 2)
    }

    btnShowAnimation() {
        cc.Tween.stopAllByTarget(this.playNode);
        this.playNode.active = true;

        cc.tween(this.playNode)
            .call(() => {
                this.playNode.scaleX = 0;
                this.playNode.scaleY = 0;
                this.playNode.angle = 3;
            })
            .to(0.1, { scaleX: 1.2, scaleY: 0.75, angle: -3 })
            .to(0.1, { scaleX: 0.93, scaleY: 1.2, angle: 2 })
            .to(0.1, { scaleX: 1.05, scaleY: 0.95, angle: -2 })
            .to(0.1, { scaleX: 0.97, scaleY: 1.03, angle: 1 })
            .to(0.1, { scaleX: 1.03, scaleY: 0.97, angle: -1 })
            .to(0.1, { scaleX: 1, scaleY: 1, angle: 0 })
            .call(() => this.btnShowCB())
            .start();
    }

    btnShowCB() {
        cc.Tween.stopAllByTarget(this.playNode);
        const scaleX = this.playNode.scaleX;
        const scaleY = this.playNode.scaleY;

        cc.tween(this.playNode)
            .to(.4, { scaleX: scaleX * 1.03, scaleY: scaleY * 0.97 })
            .to(.4, { scaleX: scaleX * 0.97, scaleY: scaleY * 1.03 })
            .union()
            .repeatForever()
            .start();
    }
    btnClickDownAni() {
        cc.Tween.stopAllByTarget(this.playNode);
        cc.tween(this.playNode)
            .call(() => {
                this.playNode.getChildByName("Mask").active = true;
            })
            .to(.5, { scaleX: .8, scaleY: .8 }, { easing: 'bounceOut' })
            .call(() => this.btnShowCB())
            .start();
    }

    btnClickUpAni() {
        cc.Tween.stopAllByTarget(this.playNode);
        cc.tween(this.playNode)
            .call(() => {
                this.playNode.getChildByName("Mask").active = false;
            })
            .to(.5, { scaleX: 1, scaleY: 1 }, { easing: 'elasticOut' })
            .call(() => this.btnShowCB())
            .start();
    }





}

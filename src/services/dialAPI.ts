import type { Profile } from "@/stores/profileStore";
import { getMotor, postMotor } from "./apiService";
import type { Context } from "@/model/context";

const cmd = (line: string) => getMotor('/cmd?cmd=' + line);

export const dialAPI = {
    // 设置环境
    setContext(context: Context) {
        const { name, pos } = context;
        const { min, max, now, magnitude } = pos;
        cmd(`c=${name}:${min}:${now}:${max}:ac:${magnitude}`);
    },
    // 同步使用人偏好设置
    setProfile(profile: Profile) {
        const { left, right } = profile.range;
        cmd(`p=${left}:${right}`);
    },
    setMotorRange(min: number, max: number) {
        postMotor('/motor/range', { min, max });
    },
    setPos(min: number, cur: number, max: number) {
        console.log('set dial pos', min, cur, max);
        postMotor('/dial/pos', { min, cur, max });
    },
    goHome() {
        postMotor('/dial/home', {});
    },
    demonstrate() {
        cmd('line!');
    }
}

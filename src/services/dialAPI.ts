import type { Profile } from "@/stores/profileStore";
import { getMotor, postMotor } from "./apiService";

const cmd = (line: string) => getMotor('/cmd?cmd=' + line);

export const dialAPI = {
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

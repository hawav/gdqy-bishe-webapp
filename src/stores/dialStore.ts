import { dial, type DialControllerState, type Finger } from '@/services/dialService'
import { defineStore, storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import { useProfileStore } from './profileStore';

// export const useDialStore = defineStore('dial', {
//     state: () => ({
//         pos: 0,
//         key: 0,
//         dialState: 'unknown' as DialControllerState,
//         imprint: 0,
//         // forceFn: (_: number) => 0 as number,
//         forceFn: (x: number) => Math.sin(2 * Math.PI * x) + Math.sin(2 * Math.PI * x * 5) * 1,
//         boundaryFn: (x: number) => x * 5,
//     }),
//     getters: {
//         forceFnWithBoundary: (state) => (x: number) => {
//             if (x < dial.min!) return state.boundaryFn(x)
//             if (x > dial.max!) return state.boundaryFn(x - dial.max!)
//             return state.forceFn(x % 1)
//         },
//         offset({ pos }) {
//             if (dial.min !== undefined && pos < dial.min - 0.1) return -0.1
//             if (dial.max !== undefined && pos > dial.max + 0.1) return 0.1
//             return pos < 0 ? ((pos - 0.5) % 1) + 0.5 : ((pos + 0.5) % 1) - 0.5
//         },
//         key0: (state) => (state.key & (1 << 0)) !== 0,
//         key1: (state) => (state.key & (1 << 1)) !== 0,
//         key2: (state) => (state.key & (1 << 2)) !== 0,
//         key3: (state) => (state.key & (1 << 3)) !== 0,
//         key4: (state) => (state.key & (1 << 4)) !== 0,
//         key_num(state) {
//             let num = 0;
//             for (let i = 0; i < 9; ++i) {
//                 if ((state.key & (1 << i)) != 0) {
//                     ++num;
//                 }
//             }
//             return num;
//         }
//     },
//     actions: {
//         updateMotorPos(pos: number) {
//             this.pos = pos
//         },
//         updateKey(key: number) {
//             this.key = key;
//         },
//         updateState(state: DialControllerState) {
//             this.dialState = state;
//         },
//         setKeyDown(key: number) {
//             this.key |= 1 << key
//             this.imprint |= 1 << key
//         },
//         setKeyUp(key: number) {
//             this.key &= ~(1 << key)
//         },
//         setForceFn(forceFn: (force: number) => number) {
//             this.forceFn = forceFn
//         },
//     },
// })

export const useDialStore = defineStore('dial', () => {
    const pos = ref(0);
    const key = ref(0);
    const dialState = ref('unknown' as DialControllerState);
    const imprint = ref(0);
    const forceFn = ref((x: number) => Math.sin(2 * Math.PI * x) + Math.sin(2 * Math.PI * x * 5) * 1);
    const boundaryFn = ref((x: number) => x * 5);

    const forceFnWithBoundary = computed(() => (x: number) => {
        if (x < dial.min!) return boundaryFn.value(x)
        if (x > dial.max!) return boundaryFn.value(x - dial.max!)
        return forceFn.value(x % 1)
    })


    const key0 = computed(() => (key.value & (1 << 0)) !== 0);
    const key_index = computed(() => (key.value & (1 << 1)) !== 0);
    const key_middle = computed(() => (key.value & (1 << 2)) !== 0);
    const key3 = computed(() => (key.value & (1 << 3)) !== 0);
    const key4 = computed(() => (key.value & (1 << 4)) !== 0);
    const key_num = computed(() => {
        let num = 0;
        for (let i = 0; i < 9; ++i) {
            if ((key.value & (1 << i)) != 0) {
                ++num;
            }
        }
        return num;
    });
    function updateMotorPos(p: number) {
        pos.value = p
    }
    function updateKey(k: number) {
        key.value = k;
    }
    function updateState(state: DialControllerState) {
        dialState.value = state;
    }

    function setKeyDown(f: Finger) {
        let k = 0;
        switch (f) {
            case 'index': k = 1; break;
            case 'middle': k = 2; break;
        }
        key.value |= 1 << k
        imprint.value |= 1 << k
    }
    function setKeyUp(f: Finger) {
        let k = 0;
        switch (f) {
            case 'index': k = 1; break;
            case 'middle': k = 2; break;
        }
        key.value &= ~(1 << k);
    }
    function setForceFn(fn: (force: number) => number) {
        forceFn.value = fn
    }

    const profileStore = useProfileStore();
    const { activeProfile } = storeToRefs(profileStore);

    const logicalPos = computed(() => {
        const { left, right } = activeProfile.value.range;
        return (pos.value - left) / (right - left)
    });

    const context = ref<null | string>(null);
    const setContext = (axis: string) => context.value = axis;

    return {
        pos,
        logicalPos,
        key,
        dialState,
        imprint,
        forceFn,
        boundaryFn,
        forceFnWithBoundary,
        key0,
        key_index,
        key_middle,
        key3,
        key4,
        key_num,
        updateMotorPos,
        updateKey,
        updateState,
        setKeyDown,
        setKeyUp,
        setForceFn,
        context,
        setContext,
    }
})

export type DialStore = ReturnType<typeof useDialStore>

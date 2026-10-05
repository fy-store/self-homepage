import type { Ref, RefObject } from "react"

/**
 * 合并多个 `ref`
 * - 通常在组件内外都需要使用到 `ref` 时使用
 * @param refs `ref` 数组
 */
export function mergeRefs<T>(...refs: (Ref<T> | undefined)[]) {
    return (value: T | null) => {
        for (const ref of refs) {
            if (!ref) continue

            if (typeof ref === 'function') {
                ref(value)
            } else {
                ;(ref as RefObject<T | null>).current = value
            }
        }
    }
}
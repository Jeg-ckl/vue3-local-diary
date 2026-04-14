/**
 * localStorage 存储工具
 * 用于日记数据的持久化存储
 */

const STORAGE_KEY = 'vue3-local-diary'

/**
 * 获取所有日记
 * @returns {Array} 日记列表
 */
export function getAllDiaries() {
    try {
        const data = localStorage.getItem(STORAGE_KEY)
            // 修复：处理 data 为 null 的情况，返回空数组而不是 null
        if (!data) return []
        return JSON.parse(data)
    } catch (error) {
        console.error('获取日记失败:', error)
        return []
    }
}

/**
 * 保存所有日记
 * @param {Array} diaries 日记列表
 */
export function saveAllDiaries(diaries) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(diaries))
    } catch (error) {
        console.error('保存日记失败:', error)
    }
}

/**
 * 添加日记
 * @param {Object} diary 日记对象
 * @returns {Object} 带 id 的日记对象
 */
export function addDiary(diary) {
    const diaries = getAllDiaries()
    const newDiary = {
        ...diary,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
    }
    diaries.push(newDiary)
    saveAllDiaries(diaries)
    return newDiary
}

/**
 * 更新日记
 * @param {string} id 日记ID
 * @param {Object} updates 更新的内容
 */
export function updateDiary(id, updates) {
    const diaries = getAllDiaries()
    const index = diaries.findIndex(d => d.id === id)
    if (index !== -1) {
        diaries[index] = {...diaries[index], ...updates, updatedAt: new Date().toISOString() }
        saveAllDiaries(diaries)
    }
}

/**
 * 删除日记
 * @param {string} id 日记ID
 */
export function deleteDiary(id) {
    const diaries = getAllDiaries()
    const index = diaries.findIndex(d => d.id === id)
    if (index !== -1) {
        diaries.splice(index, 1)
        saveAllDiaries(diaries)
    }
}

/**
 * 根据ID获取日记
 * @param {string} id 日记ID
 * @returns {Object|null}
 */
export function getDiaryById(id) {
    const diaries = getAllDiaries()
    return diaries.find(d => d.id === id) || null
}

/**
 * 根据日期获取日记
 * @param {string} date 日期字符串 YYYY-MM-DD
 * @returns {Array}
 */
export function getDiariesByDate(date) {
    const diaries = getAllDiaries()
    return diaries.filter(d => d.date === date)
}

/**
 * 格式化日期显示
 * @param {string} dateStr 日期字符串
 * @returns {string} 格式化后的日期
 */
export function formatDate(dateStr) {
    const date = new Date(dateStr)
    return `${date.getFullYear()}年${date.getMonth()}月${date.getDate()}日`
}

/**
 * 获取今日日期字符串
 * @returns {string} YYYY-MM-DD
 */
export function getTodayString() {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const day = String(today.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
}
<template>
  <div class="diary-list card">
    <div class="list-header">
      <h2 class="list-title">日记列表</h2>
      <div class="filter-section">
        <input 
          type="date" 
          class="date-input"
          v-model="filterDate"
          @change="handleFilterChange"
        />
        <button class="btn btn-secondary" @click="clearFilter" v-if="filterDate">
          清除筛选
        </button>
      </div>
    </div>
    
    <div class="diary-items" v-if="filteredDiaries.length > 0">
      <DiaryItem 
        v-for="diary in filteredDiaries" 
        :key="diary.id"
        :diary="diary"
        @edit="handleEdit"
        @delete="handleDelete"
      />
    </div>
    
    <div class="empty-state" v-else>
      <div class="empty-state-icon">📝</div>
      <p>{{ filterDate ? '该日期暂无日记' : '还没有日记，开始写一篇吧！' }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getAllDiaries, getDiariesByDate, deleteDiary } from '../utils/storage.js'
import DiaryItem from './DiaryItem.vue'

const emit = defineEmits(['edit'])

// 所有日记数据
const diaries = ref([])

// 筛选日期
const filterDate = ref('')

const filteredDiaries = computed(() => {
  let result = diaries.value
  
  // 按日期筛选
  if (filterDate.value) {
    result = getDiariesByDate(filterDate.value)
  }
  
  // 按时间倒序排列
  return result.sort((a, b) => a.date > b.date)
})

// 加载日记列表
const loadDiaries = () => {
  diaries.value = getAllDiaries()
}

// 处理编辑
const handleEdit = (diary) => {
  emit('edit', diary)
}

// 处理删除
const handleDelete = (id) => {
  if (confirm('确定要删除这篇日记吗？')) {
    deleteDiary(id)
    loadDiaries()
  }
}

// 处理筛选变化
const handleFilterChange = () => {
  // 筛选时不需要额外操作，computed 会自动计算
}

// 清除筛选
const clearFilter = () => {
  filterDate.value = ''
}

// 组件挂载时加载数据
onMounted(() => {
  loadDiaries()
})

defineExpose({
  refresh: loadDiaries
})
</script>

<style scoped>
.diary-list {
  min-height: 300px;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid #eee;
  flex-wrap: wrap;
  gap: 12px;
}

.list-title {
  font-size: 20px;
  color: #333;
}

.filter-section {
  display: flex;
  gap: 8px;
  align-items: center;
}

.diary-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
}

.empty-state-icon {
  font-size: 48px;
  margin-bottom: 16px;
}
</style>

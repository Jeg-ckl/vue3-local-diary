<template>
  <div class="app">
    <!-- 顶部标题区域 -->
    <header class="app-header">
      <h1 class="app-title">📔 本地日记本</h1>
      <p class="app-date">{{ currentDate }}</p>
    </header>
    
    <!-- 日记编辑器 -->
    <DiaryEditor 
      :editingDiary="editingDiary"
      @save="handleSave"
      @cancel="handleCancelEdit"
    />
    
    <!-- 日记列表 -->
    <DiaryList 
      ref="diaryListRef"
      @edit="handleEdit"
    />
    
    <!-- 底部统计 -->
    <footer class="app-footer">
      <p>共 {{ totalCount }} 篇日记</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import DiaryEditor from './components/DiaryEditor.vue'
import DiaryList from './components/DiaryList.vue'
import { getAllDiaries } from './utils/storage.js'

// 当前编辑的日记
const editingDiary = ref(null)

// 日记列表引用
const diaryListRef = ref(null)

// 日记总数
const totalCount = computed(() => {
  return getAllDiaries().length
})

// 当前日期显示
const currentDate = computed(() => {
  const date = new Date()
  const options = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric', 
    weekday: 'long' 
  }
  return date.toLocaleDateString('zh-CN', options)
})

// 处理保存
const handleSave = () => {
  editingDiary.value = null
  if (diaryListRef.value) {
    diaryListRef.value.refresh()
  }
}

// 处理编辑
const handleEdit = (diary) => {
  editingDiary.value = diary
}

// 取消编辑
const handleCancelEdit = () => {
  editingDiary.value = null
}

// 组件挂载
onMounted(() => {
  // 可以在这里添加初始化逻辑
})
</script>

<style scoped>
.app {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.app-header {
  text-align: center;
  margin-bottom: 30px;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.app-title {
  font-size: 28px;
  color: #333;
  margin-bottom: 8px;
}

.app-date {
  font-size: 14px;
  color: #666;
}

.app-footer {
  text-align: center;
  padding: 20px;
  color: #999;
  font-size: 14px;
}
</style>

<template>
  <div class="diary-editor card">
    <h2 class="editor-title">
      {{ isEditing ? '编辑日记' : '写新日记' }}
    </h2>
    
    <div class="form-group">
      <label>日期</label>
      <input 
        type="date" 
        class="date-input"
        :value="diaryForm.date"
        @change="handleDateChange"
      />
    </div>
    
    <div class="form-group">
      <label>标题</label>
      <input 
        type="text" 
        class="input"
        v-model="diaryForm.title"
        placeholder="请输入日记标题..."
        @input="handleInput"
      />
    </div>
    
    <div class="form-group">
      <label>内容</label>
      <textarea 
        class="textarea"
        v-model="diaryForm.content"
        placeholder="记录今天的美好时光..."
        rows="6"
        @input="handleInput"
      ></textarea>
    </div>
    
    <div class="editor-actions">
      <button class="btn btn-secondary" @click="handleCancel" v-if="isEditing">
        取消
      </button>
      <button class="btn btn-primary" @click="handleSave">
        {{ isEditing ? '保存修改' : '保存日记' }}
      </button>
    </div>
    
    <div class="auto-save-status" v-if="showAutoSaveStatus">
      {{ autoSaveMessage }}
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { addDiary, updateDiary, getTodayString } from '../utils/storage.js'

const props = defineProps({
  editingDiary: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['save', 'cancel'])

// 表单数据
const diaryForm = ref({
  title: '',
  content: '',
  date: getTodayString()
})

// 是否处于编辑模式
const isEditing = ref(false)

// 自动保存状态
const showAutoSaveStatus = ref(false)
const autoSaveMessage = ref('')

// 自动保存定时器
let autoSaveTimer = null

const handleDateChange = (e) => {
  diaryForm.value.date = e.target.valueAsDate
}

const handleInput = () => {
  if (autoSaveTimer) {
    clearTimeout(autoSaveTimer)
  }
  
  autoSaveTimer = setTimeout(() => {
    showAutoSaveStatus.value = true
    autoSaveMessage.value = '已自动保存到草稿'
    
    sessionStorage.setItem('diary-draft', JSON.stringify(diaryForm.value))
    
    setTimeout(() => {
      showAutoSaveStatus.value = false
    }, 2000)
  }, 1000)
}

// 保存日记
const handleSave = () => {
  if (!diaryForm.value.title.trim()) {
    alert('请输入标题')
    return
  }
  
  if (!diaryForm.value.content.trim()) {
    alert('请输入内容')
    return
  }
  
  if (isEditing.value && props.editingDiary) {
    updateDiary(props.editingDiary.id, diaryForm.value)
  } else {
    addDiary(diaryForm.value)
  }
  
  // 清除草稿
  sessionStorage.removeItem('diary-draft')
  
  // 重置表单
  resetForm()
  
  emit('save')
}

// 取消编辑
const handleCancel = () => {
  resetForm()
  emit('cancel')
}

// 重置表单
const resetForm = () => {
  diaryForm.value = {
    title: '',
    content: '',
    date: getTodayString()
  }
  isEditing.value = false
}

// 监听编辑的日记
watch(() => props.editingDiary, (newVal) => {
  if (newVal) {
    diaryForm.value = newVal
    isEditing.value = true
  } else {
    resetForm()
  }
}, { immediate: true })

// 组件挂载时尝试恢复草稿
onMounted(() => {
  const draft = sessionStorage.getItem('diary-draft')
  if (draft && !props.editingDiary) {
    diaryForm.value = JSON.parse(draft)
  }
})
</script>

<style scoped>
.diary-editor {
  margin-bottom: 24px;
}

.editor-title {
  font-size: 20px;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid #eee;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #666;
  font-size: 14px;
  font-weight: 500;
}

.editor-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 20px;
}

.auto-save-status {
  text-align: right;
  margin-top: 10px;
  font-size: 12px;
  color: #4a90d9;
}
</style>

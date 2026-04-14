<template>
  <div class="diary-item" @click="handleClick">
    <div class="diary-header">
      <h3 class="diary-title">{{ diary.title }}</h3>
      <span class="diary-date">{{ formattedDate }}</span>
    </div>
    <p class="diary-preview">{{ contentPreview }}</p>
    <div class="diary-actions" @click.stop>
      <button class="btn-action edit" @click="handleEdit" title="编辑">
        ✏️
      </button>
      <button class="btn-action delete" @click="handleDelete" title="删除">
        🗑️
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { formatDate } from '../utils/storage.js'

const props = defineProps({
  diary: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['edit', 'delete'])

const formattedDate = computed(() => {
  return formatDate(props.diary.date)
})

// 内容预览
const contentPreview = computed(() => {
  const maxLength = 100
  if (props.diary.content.length > maxLength) {
    return props.diary.content.substring(0, maxLength) + '...'
  }
  return props.diary.content
})

// 点击整行
const handleClick = () => {
  // 点击整行也可以编辑
  emit('edit', props.diary)
}

// 编辑
const handleEdit = () => {
  emit('edit', props.diary)
}

// 删除
const handleDelete = () => {
  emit('delete', props.diary.id)
}
</script>

<style scoped>
.diary-item {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid transparent;
}

.diary-item:hover {
  background: #fff;
  border-color: #4a90d9;
  box-shadow: 0 2px 8px rgba(74, 144, 217, 0.15);
}

.diary-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
  gap: 12px;
}

.diary-title {
  font-size: 16px;
  color: #333;
  margin: 0;
  flex: 1;
  word-break: break-all;
}

.diary-date {
  font-size: 12px;
  color: #999;
  white-space: nowrap;
}

.diary-preview {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin: 0 0 12px 0;
  word-break: break-all;
}

.diary-actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

.btn-action {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  padding: 4px 8px;
  border-radius: 4px;
  transition: background 0.2s;
}

.btn-action:hover {
  background: #e9ecef;
}

.btn-action.edit:hover {
  background: #e3f2fd;
}

.btn-action.delete:hover {
  background: #ffebee;
}
</style>

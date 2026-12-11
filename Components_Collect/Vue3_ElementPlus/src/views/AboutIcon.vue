<template>
  <div class="element-plus-icon">
    <h1>Element Plus Icon 特殊用法</h1>
    <el-divider />
    
    <el-card shadow="never" class="section-card">
      <template #header>
        <div class="section-header">
          <el-icon><DataLine /></el-icon>
          <span>1. 通过组件动态使用图标</span>
        </div>
      </template>
      <div class="demo-box">
        <el-tag type="warning" effect="dark">核心方法</el-tag>
        <pre><code>&lt;component :is="'IconName' /&gt;</code></pre>
      </div>
      <p class="tip">这是 Element Plus 图标最强大的用法，可以动态切换图标。实际效果：</p>
      <div class="icon-grid">
        <div v-for="item in icons" :key="item.name" class="icon-item">
          <el-icon :size="28" :color="item.color">
            <component :is="item.icon" />
          </el-icon>
          <span class="icon-name">{{ item.name }}</span>
        </div>
      </div>
    </el-card>

    <el-card shadow="never" class="section-card">
      <template #header>
        <div class="section-header">
          <el-icon><Pointer /></el-icon>
          <span>2. 按钮中的图标</span>
        </div>
      </template>
      <div class="button-group">
        <el-button :icon="Search" circle />
        <el-button type="primary" :icon="Edit" circle />
        <el-button type="success" :icon="Check" circle />
        <el-button type="warning" :icon="Star" circle />
        <el-button type="danger" :icon="Delete" circle />
      </div>
    </el-card>

    <el-card shadow="never" class="section-card">
      <template #header>
        <div class="section-header">
          <el-icon><EditPen /></el-icon>
          <span>3. 带图标的表单元素</span>
        </div>
      </template>
      <el-form label-width="80px" class="demo-form">
        <el-form-item label="搜索">
          <el-input :prefix-icon="Search" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="编辑">
          <el-input :prefix-icon="Edit" />
        </el-form-item>
        <el-form-item label="时间">
          <el-date-picker :prefix-icon="Clock" />
        </el-form-item>
        <el-form-item label="位置">
          <el-input :suffix-icon="Location" placeholder="请输入位置" />
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never" class="section-card">
      <template #header>
        <div class="section-header">
          <el-icon><List /></el-icon>
          <span>4. 使用 icon 属性</span>
        </div>
      </template>
      <div class="icon-btn-wrap">
        <el-button v-for="item in icons" :key="item.name" :icon="item.icon" type="primary">按钮</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { Search, Edit, Delete, Check, Star, Clock, Location, User, Lock, Bell, House, Setting, DataLine, Pointer, EditPen, List } from '@element-plus/icons-vue'

const icons = [
  { name: 'Search', icon: Search, color: '#409EFF' },
  { name: 'Edit', icon: Edit, color: '#67C23A' },
  { name: 'Delete', icon: Delete, color: '#F56C6C' },
  { name: 'Check', icon: Check, color: '#E6A23C' },
  { name: 'Star', icon: Star, color: '#E6A23C' },
  { name: 'Clock', icon: Clock, color: '#909399' },
  { name: 'Location', icon: Location, color: '#F56C6C' },
  { name: 'User', icon: User, color: '#409EFF' },
  { name: 'Lock', icon: Lock, color: '#E6A23C' },
  { name: 'Bell', icon: Bell, color: '#F56C6C' },
  { name: 'House', icon: House, color: '#409EFF' },
  { name: 'Setting', icon: Setting, color: '#909399' },
]
</script>

<style scoped>
.element-plus-icon {
  padding: 20px;
}

h1 {
  margin: 0 0 10px 0;
  font-size: 24px;
  font-weight: 600;
  color: #303133;
}

.section-card {
  margin-bottom: 20px;
  border-radius: 8px;
}

.section-card :deep(.el-card__header) {
  padding: 14px 20px;
  background: linear-gradient(135deg, #f5f7fa 0%, #fff 100%);
  border-bottom: 1px solid #ebeef5;
}

.section-card :deep(.el-card__body) {
  padding: 20px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 500;
  color: #303133;
}

.section-header .el-icon {
  color: #409EFF;
}

.demo-box {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  background: #282c34;
  border-radius: 6px;
  margin-bottom: 12px;
}

.demo-box pre {
  margin: 0;
}

.demo-box code {
  font-family: 'Monaco', 'Menlo', 'Consolas', monospace;
  font-size: 14px;
  color: #abb2bf;
}

.tip {
  margin: 0;
  font-size: 13px;
  color: #909399;
  line-height: 1.5;
}

.icon-grid {
  margin-top: 8px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 16px;
}

.icon-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 16px 8px;
  border: 1px solid #ebeef5;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.icon-item:hover {
  border-color: #409EFF;
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.15);
  transform: translateY(-2px);
}

.icon-name {
  font-size: 12px;
  color: #606266;
  text-align: center;
}

.button-group {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.demo-form {
  max-width: 500px;
}

.icon-btn-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>

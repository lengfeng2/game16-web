<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <n-icon size="48" style="color: #18a058">
          <cube-outline />
        </n-icon>
        <n-h2 style="margin: 16px 0 8px 0; color: #18a058">CRM管理系统</n-h2>
        <n-text depth="3">企业客户关系管理系统</n-text>
      </div>
      <n-form
        ref="formRef"
        :model="loginForm"
        :rules="rules"
        :label-placement="labelPlacement"
        style="margin-top: 24px"
      >
        <n-form-item label="用户名" path="username">
          <n-input
            v-model:value="loginForm.username"
            placeholder="请输入用户名"
            :disabled="loading"
          >
            <template #prefix>
              <n-icon>
                <person-outline />
              </n-icon>
            </template>
          </n-input>
        </n-form-item>
        <n-form-item label="密码" path="password">
          <n-input
            v-model:value="loginForm.password"
            type="password"
            placeholder="请输入密码"
            show-password-on="click"
            :disabled="loading"
            @keyup.enter="handleLogin"
          >
            <template #prefix>
              <n-icon>
                <lock-closed-outline />
              </n-icon>
            </template>
          </n-input>
        </n-form-item>
        <n-form-item>
          <n-checkbox v-model:checked="rememberMe">记住我</n-checkbox>
          <n-button text type="primary" style="float: right">忘记密码？</n-button>
        </n-form-item>
        <n-form-item>
          <n-button
            type="primary"
            block
            :loading="loading"
            @click="handleLogin"
            size="large"
          >
            登录
          </n-button>
        </n-form-item>
      </n-form>
      <div class="login-tips">
        <n-text depth="3">提示：用户名 admin，密码 admin123</n-text>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { FormInst, FormRules, useMessage } from 'naive-ui'
import { CubeOutline, PersonOutline, LockClosedOutline } from '@vicons/ionicons5'
import { useUserStore } from '@/stores/user'
import { mockUsers } from '@/mock'

const router = useRouter()
const message = useMessage()
const userStore = useUserStore()

const formRef = ref<FormInst | null>(null)
const labelPlacement = 'top'
const loading = ref(false)
const rememberMe = ref(false)

const loginForm = reactive({
  username: '',
  password: ''
})

const rules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
}

const handleLogin = () => {
  formRef.value?.validate((errors) => {
    if (!errors) {
      loading.value = true
      setTimeout(() => {
        const user = mockUsers.find(u => u.username === loginForm.username)
        if (user && loginForm.password === 'admin123') {
          userStore.setToken('mock-jwt-token-' + Date.now())
          userStore.setUserInfo(user)
          message.success('登录成功')
          router.push('/dashboard')
        } else {
          message.error('用户名或密码错误')
        }
        loading.value = false
      }, 1000)
    }
  })
}
</script>

<style scoped>
.login-container {
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  background-image: url('data:image/svg+xml,%3Csvg width="42" height="44" viewBox="0 0 42 44" xmlns="http://www.w3.org/2000/svg"%3E%3Cg id="Page-1" fill="none" fill-rule="evenodd"%3E%3Cg id="brick-wall" fill="%23FFFFFF" fill-opacity="0.05"%3E%3Cpath d="M0 0h42v44H0V0zm1 1h40v20H1V1zM0 23h20v20H0V23zm22 0h20v20H22V23z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');
}

.login-card {
  width: 400px;
  background: #fff;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.login-header {
  text-align: center;
}

.login-tips {
  margin-top: 24px;
  text-align: center;
  padding: 12px;
  background-color: #f3f7ff;
  border-radius: 8px;
}
</style>

<template>
  <div class="login-container">
    <div class="login-form">
      <h2 class="login-title">工单管理系统</h2>
      <el-form
        :model="loginForm"
        :rules="rules"
        ref="formRef"
        class="form"
      >
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            size="large"
            prefix-icon="User"
          />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            prefix-icon="Lock"
            show-password
          />
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            size="large"
            class="login-btn"
            @click="handleLogin"
            :loading="loading"
          >
            登录
          </el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

export default {
  name: 'Login',
  setup() {
    const router = useRouter()
    const formRef = ref()
    const loading = ref(false)
    
    const loginForm = ref({
      username: '',
      password: ''
    })
    
    const rules = {
      username: [
        { required: true, message: '请输入用户名', trigger: 'blur' }
      ],
      password: [
        { required: true, message: '请输入密码', trigger: 'blur' }
      ]
    }
    
    const handleLogin = async () => {
      if (!formRef.value) return
      
      try {
        const valid = await formRef.value.validate()
        if (valid) {
          loading.value = true
          
          // 模拟登录逻辑
          setTimeout(() => {
            const isAdmin = loginForm.value.username === 'admin'
            localStorage.setItem('userRole', isAdmin ? 'admin' : 'user')
            localStorage.setItem('username', loginForm.value.username)
            
            ElMessage.success('登录成功')
            router.push('/main')
          }, 500)
        }
      } catch (error) {
        console.log('表单验证失败')
      } finally {
        loading.value = false
      }
    }
    
    return {
      loginForm,
      rules,
      formRef,
      loading,
      handleLogin
    }
  }
}
</script>

<style lang="less" scoped>
.login-container {
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  justify-content: center;
  align-items: center;
}

.login-form {
  background: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  width: 400px;
}

.login-title {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
  font-size: 24px;
  font-weight: 600;
}

.form {
  .login-btn {
    width: 100%;
    margin-top: 10px;
  }
}
</style>
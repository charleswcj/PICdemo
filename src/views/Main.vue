<template>
  <div class="main-container">
    <!-- 头部导航 -->
    <el-header class="header">
      <div class="header-content">
        <h1 class="title">工单管理系统</h1>
        <div class="user-info">
          <span>欢迎，{{ username }}</span>
          <el-button type="text" @click="handleLogout" class="logout-btn">
            退出登录
          </el-button>
        </div>
      </div>
    </el-header>

    <!-- 主要内容区域 -->
    <el-main class="main-content">
      <div class="content-wrapper">
        <!-- 工单表格区域 -->
        <el-card class="table-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span>工单列表</span>
            </div>
          </template>
          
          <el-table
            :data="workOrders"
            style="width: 100%"
            stripe
            border
          >
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="project" label="Project" />
            <el-table-column prop="overtime" label="Overtime" width="120">
              <template #default="{ row }">
                <el-tag :type="row.overtime ? 'danger' : 'success'">
                  {{ row.overtime ? '是' : '否' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="hours" label="Hours" width="100" />
            <el-table-column prop="created_at" label="Created At" width="180" />
            <el-table-column label="操作" width="120" v-if="isAdmin">
              <template #default="{ $index }">
                <el-button
                  type="danger"
                  size="small"
                  @click="handleDelete($index)"
                >
                  Delete
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-card>

        <!-- 图表区域 -->
        <el-card class="chart-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span>Project Hours Distribution</span>
            </div>
          </template>
          
          <div ref="chartRef" class="chart-container"></div>
        </el-card>
      </div>
    </el-main>
  </div>
</template>

<script>
import { ref, onMounted, computed, nextTick, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as echarts from 'echarts'

// 模拟数据
const mockData = [
  {
    id: "001",
    project: "Road Project A",
    overtime: true,
    hours: 3.5,
    created_at: "2024-04-10 10:30"
  },
  {
    id: "002",
    project: "Bridge Maintenance B",
    overtime: false,
    hours: 2,
    created_at: "2024-04-09 13:00"
  },
  {
    id: "003",
    project: "Pipeline Fix C",
    overtime: true,
    hours: 4.5,
    created_at: "2024-04-08 08:00"
  },
  {
    id: "004",
    project: "Bridge Maintenance B",
    overtime: true,
    hours: 3,
    created_at: "2024-04-07 16:45"
  },
  {
    id: "005",
    project: "Tunnel Cleaning D",
    overtime: false,
    hours: 8.1,
    created_at: "2024-04-03 11:43"
  }
]

export default {
  name: 'Main',
  setup() {
    const router = useRouter()
    const chartRef = ref()
    let chartInstance = null
    
    const workOrders = ref([...mockData])
    const username = ref(localStorage.getItem('username') || '用户')
    const isAdmin = computed(() => localStorage.getItem('userRole') === 'admin')

    // 计算图表数据
    const chartData = computed(() => {
      const projectHours = {}
      
      workOrders.value.forEach(order => {
        if (projectHours[order.project]) {
          projectHours[order.project] += order.hours
        } else {
          projectHours[order.project] = order.hours
        }
      })
      
      return {
        projects: Object.keys(projectHours),
        hours: Object.values(projectHours)
      }
    })

    // 初始化图表
    const initChart = () => {
      if (!chartRef.value) return
      
      chartInstance = echarts.init(chartRef.value)
      updateChart()
    }

    // 更新图表
    const updateChart = () => {
      if (!chartInstance) return
      
      const option = {
        title: {
          text: 'Project Hours Distribution',
          left: 'center',
          textStyle: {
            fontSize: 16,
            fontWeight: 'bold'
          }
        },
        tooltip: {
          trigger: 'axis',
          formatter: '{b}: {c} hours'
        },
        xAxis: {
          type: 'category',
          data: chartData.value.projects,
          axisLabel: {
            rotate: 45
          }
        },
        yAxis: {
          type: 'value',
          name: 'Hours'
        },
        series: [
          {
            data: chartData.value.hours,
            type: 'bar',
            itemStyle: {
              color: '#409EFF'
            },
            label: {
              show: true,
              position: 'top'
            }
          }
        ],
        grid: {
          left: '3%',
          right: '4%',
          bottom: '15%',
          top: '15%',
          containLabel: true
        }
      }
      
      chartInstance.setOption(option)
    }

    // 删除工单
    const handleDelete = async (index) => {
      try {
        await ElMessageBox.confirm(
          '确定要删除这条工单吗？',
          '提示',
          {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }
        )
        
        workOrders.value.splice(index, 1)
        ElMessage.success('删除成功')
        
        // 更新图表
        nextTick(() => {
          updateChart()
        })
      } catch (error) {
        // 用户取消删除
      }
    }

    // 退出登录
    const handleLogout = () => {
      localStorage.removeItem('userRole')
      localStorage.removeItem('username')
      router.push('/login')
    }

    onMounted(() => {
      // 检查登录状态
      const userRole = localStorage.getItem('userRole')
      if (!userRole) {
        router.push('/login')
        return
      }
      
      // 初始化图表
      initChart()
      
      // 监听窗口大小变化，重新渲染图表
      window.addEventListener('resize', () => {
        if (chartInstance) {
          chartInstance.resize()
        }
      })
    })

    // 监听数据变化，更新图表
    onMounted(() => {
      watch(chartData, () => {
        updateChart()
      }, { deep: true })
    })

    return {
      workOrders,
      username,
      isAdmin,
      chartRef,
      handleDelete,
      handleLogout
    }
  }
}
</script>

<style lang="less" scoped>
.main-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0;
  
  .header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 20px;
    height: 100%;
    
    .title {
      margin: 0;
      font-size: 24px;
      font-weight: 600;
    }
    
    .user-info {
      display: flex;
      align-items: center;
      gap: 15px;
      
      .logout-btn {
        color: white;
        
        &:hover {
          color: #e6f7ff;
        }
      }
    }
  }
}

.main-content {
  flex: 1;
  padding: 20px;
  background-color: #f5f7fa;
  
  .content-wrapper {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
}

.table-card,
.chart-card {
  .card-header {
    font-size: 18px;
    font-weight: 600;
    color: #303133;
  }
}

.chart-container {
  width: 100%;
  height: 400px;
}

// 响应式设计
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 10px;
    text-align: center;
  }
  
  .main-content {
    padding: 10px;
  }
  
  .chart-container {
    height: 300px;
  }
}
</style>
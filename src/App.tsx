import { useState } from 'react';
import { styled } from '@mui/material/styles';
import { Button, Stack, Dialog, DialogContent, CircularProgress, Typography, Box } from '@mui/material';
import { alpha, keyframes } from '@mui/system';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'; // 引入图标
import { CenterPositionDiv } from './components/common';
import { Input } from "./components/input";
import { useInputStore } from './store/inputStore';

// --- 新增：为对话框的光晕效果创建脉冲动画 ---
// 颜色已调整为与您的 GenerateButton 匹配
const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 ${alpha('#0ea5e9', 0.4)};
  }
  70% {
    box-shadow: 0 0 0 25px ${alpha('#0ea5e9', 0)};
  }
  100% {
    box-shadow: 0 0 0 0 ${alpha('#0ea5e9', 0)};
  }
`;

const Root = styled(CenterPositionDiv)({
  width: "100%",
  height: "100%",
  flexDirection: "column",
  background: 'radial-gradient(1200px 600px at 10% -10%, rgba(14,165,233,0.15) 0%, rgba(14,165,233,0) 60%), linear-gradient(180deg, #0b1020 0%, #0e1426 100%)',
});

const GenerateButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(1.2, 4),
  width:"800px",
  borderRadius: '12px',
  fontWeight: 600,
  fontSize: '1rem',
  color: '#ffffff',
  backgroundColor: '#0ea5e9',
  boxShadow: `0 8px 20px ${alpha('#0ea5e9', 0.3)}, 0 2px 8px ${alpha('#0b1020', 0.25)}`,
  transition: 'background-color 250ms ease, transform 150ms ease, box-shadow 250ms ease',

  '&:hover': {
    backgroundColor: '#0284c7',
    transform: 'translateY(-1px)',
    boxShadow: `0 12px 28px ${alpha('#0ea5e9', 0.35)}, 0 3px 10px ${alpha('#0b1020', 0.2)}`,
  },

  '&.Mui-disabled': {
    color: alpha('#ffffff', 0.4),
    backgroundColor: alpha('#ffffff', 0.1),
    boxShadow: 'none',
  },
}));

// --- 新增：美化后的高级商务风格 Dialog 组件 ---
// 样式已根据您的暗色主题进行定制
function AdvancedGeneratingDialog({ open }: {open:boolean}) {
  return (
    <Dialog
      open={open}
      aria-labelledby="generating-dialog-title"
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '16px',
          // 使用与您的背景协调的深色
          backgroundColor: '#1a2035', 
          // 移除MUI默认的渐变背景以获得纯色效果
          backgroundImage: 'none', 
          boxShadow: `0 20px 40px ${alpha('#000000', 0.3)}`,
          padding:"0"
        }
      }}
    >
      <DialogContent sx={{ p: 10 }}>
        <Stack
          direction="column"
          spacing={3}
          alignItems="center"
          justifyContent="center"
          sx={{ textAlign: 'center' }}
        >
          {/* 加载动画容器 */}
          <Box sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', mb: 3 }}>
            {/* 外层的脉冲光晕效果 */}
            <Box
              sx={{
                width: 100,
                height: 100,
                borderRadius: '50%',
                animation: `${pulse} 2s infinite`,
                position: 'absolute',
              }}
            />
            {/* 灰色的背景轨道 */}
            <CircularProgress
              variant="determinate"
              sx={{
                color: alpha('#ffffff', 0.15),
                position: 'absolute',
              }}
              size={100}
              thickness={2.5}
              value={100}
            />
            {/* 蓝色的动态加载环 */}
            <CircularProgress
              variant="indeterminate"
              disableShrink
              sx={{
                color: '#0ea5e9', // 匹配按钮颜色
                animationDuration: '800ms',
                position: 'absolute',
              }}
              size={100}
              thickness={2.5}
            />
            {/* 中心的图标 */}
            <AutoAwesomeIcon sx={{ fontSize: 40, color: '#0ea5e9' }} />
          </Box>

          {/* 标题 */}
          <Typography
            variant="h5"
            component="h2"
            id="generating-dialog-title"
            sx={{ fontWeight: 'bold', color: '#ffffff' }}
            style={{marginTop:"56px"}}
          >
            正在生成高度图
          </Typography>

          {/* 描述性文字 */}
          <Typography variant="body1" sx={{ color: alpha('#ffffff', 0.7) }}>
            请稍候，请求正在处理中...
          </Typography>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}


function App() {
  const { inputImg } = useInputStore();
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateClick = async () => {
    setIsGenerating(true);
    try {
      // 模拟一个10秒的生成过程
      await new Promise(resolve => setTimeout(resolve, 10000));
    } catch (error) {
      console.error("生成过程中发生错误:", error);
    } finally {
      // setIsGenerating(false);
      console.log("生成过程结束。");
    }
  };

  return (
    <Root>
      <Stack spacing={4} alignItems="center" sx={{ width: '100%' }}>
        <Input />
        
        <GenerateButton
          variant="contained"
          disabled={!inputImg || isGenerating}
          onClick={handleGenerateClick}
        >
          {isGenerating ? '正在生成中...' : '生成高度图'}
        </GenerateButton>
      </Stack>

      {/* --- 替换部分 --- */}
      {/* 使用新的、美化后的 Dialog 组件 */}
      <AdvancedGeneratingDialog open={isGenerating} />
      
    </Root>
  )
}

export default App;
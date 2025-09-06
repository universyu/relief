import { styled } from '@mui/material/styles'
import { Button, Stack } from '@mui/material'
import { alpha } from '@mui/system'
import { CenterPositionDiv } from './components/common'
import { Input } from "./components/input"
import { useInputStore } from './store/inputStore' // Assuming store path

const Root = styled(CenterPositionDiv)({
  width: "100%",
  height: "100%",
  flexDirection: "column",
  background: 'radial-gradient(1200px 600px at 10% -10%, rgba(14,165,233,0.15) 0%, rgba(14,165,233,0) 60%), linear-gradient(180deg, #0b1020 0%, #0e1426 100%)',
});

// Create a styled button for a consistent and appealing look
const GenerateButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(1.2, 4),
  width:"800px",
  borderRadius: '12px',
  fontWeight: 600,
  fontSize: '1rem',
  color: '#ffffff',
  backgroundColor: '#0ea5e9', // A vibrant sky blue
  boxShadow: `0 8px 20px ${alpha('#0ea5e9', 0.3)}, 0 2px 8px ${alpha('#0b1020', 0.25)}`,
  transition: 'background-color 250ms ease, transform 150ms ease, box-shadow 250ms ease',

  '&:hover': {
    backgroundColor: '#0284c7', // A slightly darker blue for hover
    transform: 'translateY(-1px)',
    boxShadow: `0 12px 28px ${alpha('#0ea5e9', 0.35)}, 0 3px 10px ${alpha('#0b1020', 0.2)}`,
  },

  // Styles for the disabled state
  '&.Mui-disabled': {
    color: alpha('#ffffff', 0.4),
    backgroundColor: alpha('#ffffff', 0.1),
    boxShadow: 'none',
  },
}));


function App() {
  // 1. Access the inputImg state from the store
  const { inputImg } = useInputStore();

  const handleGenerateClick = () => {
    // This is where you would trigger the deep image generation process
    console.log("Generating deep image from:", inputImg);
    // Add your API call or generation logic here
  };

  return (
    <Root>
      {/* 2. Use a Stack for layout and spacing */}
      <Stack spacing={4} alignItems="center" sx={{ width: '100%' }}>
        <Input />
        
        {/* 3. Add the Generate button */}
        <GenerateButton
          variant="contained"
          disabled={!inputImg} // The button is disabled if inputImg is null or an empty string
          onClick={handleGenerateClick}
        >
          生成高度图
        </GenerateButton>
      </Stack>
    </Root>
  )
}

export default App;
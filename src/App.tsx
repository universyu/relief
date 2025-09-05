
import { styled } from '@mui/material'
import { CenterPositionDiv  } from './components/common'
import { Input } from "./components/input"

const Root = styled(CenterPositionDiv)({
    width:"100%",
    height:"100%",
    background:
    'radial-gradient(1200px 600px at 10% -10%, rgba(14,165,233,0.15) 0%, rgba(14,165,233,0) 60%), linear-gradient(180deg, #0b1020 0%, #0e1426 100%)',  })

function App() {

  return (
    <Root>
      <Input /> 
      
    </Root>
  )
}

export default App

import { useRef } from 'react'
import {
  Box,
  Card,
  CardActionArea,
  CardMedia,
  IconButton,
  Backdrop,
  Typography,
  Stack,
  Tooltip,
  alpha,
} from '@mui/material'
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined'
import { useInputStore } from '../../store/inputStore'

export const Input = () => {
  const { inputImg, setInputImg } = useInputStore()
  const fileRef = useRef<HTMLInputElement | null>(null)

  const openFilePicker = () => fileRef.current?.click()

  const handleFile: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return
    const url = URL.createObjectURL(file)
    setInputImg(url)
    e.currentTarget.value = ''
  }

  const clearImage = () => {
    if (inputImg?.startsWith('blob:')) {
      try { URL.revokeObjectURL(inputImg) } catch {}
    }
    setInputImg('')
  }

  return (
    <Box sx={{ width: '100%', maxWidth: 520, mx: 'auto', px: { xs: 2, sm: 0 } }}>
      <Card
        elevation={0}
        sx={{
          borderRadius: 2, // 较小圆角
          overflow: 'hidden',
          position: 'relative',
          bgcolor: alpha('#f8fafc', 0.9),
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          border: `1px solid ${alpha('#94a3b8', 0.35)}`,
          boxShadow: `
            0 12px 28px ${alpha('#0b1020', 0.28)},
            0 2px 8px ${alpha('#0b1020', 0.18)}
          `,
          transition: 'transform 140ms ease, box-shadow 200ms ease, border-color 180ms ease',
          '&:hover': {
            transform: 'translateY(-1px)',
            boxShadow: `
              0 16px 36px ${alpha('#0b1020', 0.34)},
              0 3px 10px ${alpha('#0b1020', 0.22)}
            `,
            borderColor: alpha('#64748b', 0.5),
          },
        }}
      >
        {inputImg ? (
          <Box
            sx={{
              position: 'relative',
              '&:hover .hover-overlay': { opacity: 1, visibility: 'visible' },
            }}
          >
            <CardMedia
              component="img"
              src={inputImg}
              alt="预览图片"
              sx={{
                width: '100%',
                height: { xs: 240, sm: 300 },
                objectFit: 'contain',
                display: 'block',
                backgroundColor: '#eef2f7',
              }}
            />
            {/* Hover 轻遮罩 */}
            <Backdrop
              open
              className="hover-overlay"
              sx={{
                position: 'absolute',
                inset: 0,
                color: '#111827',
                zIndex: 1,
                background: 'linear-gradient(180deg, rgba(15,23,42,0.08) 0%, rgba(15,23,42,0.22) 100%)',
                opacity: 0,
                visibility: 'hidden',
                transition: 'opacity 140ms ease',
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Tooltip title="移除图片">
                  <IconButton
                    onClick={clearImage}
                    aria-label="删除图片"
                    sx={{
                      color: '#0f172a',
                      bgcolor: alpha('#ffffff', 0.85),
                      border: '1px solid',
                      borderColor: alpha('#94a3b8', 0.5),
                      boxShadow: `0 6px 18px ${alpha('#0b1020', 0.22)}`,
                      '&:hover': {
                        bgcolor: '#ffffff',
                        borderColor: alpha('#64748b', 0.6),
                      },
                    }}
                  >
                    <DeleteOutlineRoundedIcon fontSize="medium" />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Backdrop>
          </Box>
        ) : (
          <CardActionArea
            onClick={openFilePicker}
            sx={{
              p: 3,
              height: { xs: 240, sm: 300 },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: alpha('#ffffff', 0.6),
              border: '1.5px dashed',
              borderColor: alpha('#94a3b8', 0.5),
              '&:hover': {
                borderColor: alpha('#64748b', 0.7),
                boxShadow: `inset 0 0 0 1px ${alpha('#64748b', 0.2)}`,
              },
            }}
          >
            <Stack spacing={1.2} alignItems="center" textAlign="center">
              <CloudUploadOutlinedIcon sx={{ fontSize: 40, color: '#334155' }} />
              <Typography variant="subtitle1" sx={{ color: '#0f172a', fontWeight: 600 }}>
                点击上传图片
              </Typography>
              <Typography variant="body2" sx={{ color: '#475569' }}>
                支持 PNG、JPG、JPEG、WEBP 等格式
              </Typography>
            </Stack>
          </CardActionArea>
        )}

        {/* 隐藏的文件选择器 */}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          style={{ display: 'none' }}
        />
      </Card>
    </Box>
  )
}
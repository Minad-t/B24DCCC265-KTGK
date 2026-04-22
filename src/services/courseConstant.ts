export const STATUS_ENUM = {
  'Đang mở': { text: 'Đang mở', status: 'Processing' },
  'Đã kết thúc': { text: 'Đã kết thúc', status: 'Default' },
  'Tạm dừng': { text: 'Tạm dừng', status: 'Warning' },
};

export const STATUS_OPTIONS = Object.keys(STATUS_ENUM).map((key) => ({
  label: STATUS_ENUM[key as keyof typeof STATUS_ENUM].text,
  value: key,
}));
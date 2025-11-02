import { ThemeConfig } from 'antd';
import { colors } from './colors';

export const theme: ThemeConfig = {
  token: {
    colorPrimary: colors.primary,
    colorSuccess: colors.success,
    colorWarning: colors.warning,
    colorError: colors.error,
    colorInfo: colors.info,
    colorBgBase: colors.background.default,
    colorBgContainer: colors.background.paper,
    colorBorder: colors.border.main,
    colorText: colors.text.primary,
    colorTextSecondary: colors.text.secondary,
    borderRadius: 4,
    fontSize: 14,
    fontFamily: 'Georgia, "Times New Roman", serif',
  },
  components: {
    Button: {
      controlHeight: 44,
      controlHeightLG: 48,
      controlHeightSM: 36,
      borderRadius: 4,
      fontWeight: 500,
    },
    Input: {
      controlHeight: 44,
      controlHeightLG: 48,
      controlHeightSM: 36,
      borderRadius: 4,
    },
    Card: {
      borderRadius: 4,
      boxShadowTertiary: '0 2px 8px rgba(62, 39, 35, 0.1)',
    },
    Layout: {
      headerBg: colors.background.paper,
      bodyBg: colors.background.default,
    },
  },
};

export { colors } from './colors';
export { typography } from './typography';

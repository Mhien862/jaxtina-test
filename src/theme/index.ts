import { ThemeConfig } from 'antd';
import { colors } from './colors';

export const theme: ThemeConfig = {
  token: {
    colorPrimary: colors.primary,
    colorSuccess: colors.success,
    colorWarning: colors.warning,
    colorError: colors.error,
    colorInfo: colors.info,
    borderRadius: 8,
    fontSize: 14,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  components: {
    Button: {
      controlHeight: 44,
      controlHeightLG: 48,
      controlHeightSM: 36,
    },
    Input: {
      controlHeight: 44,
      controlHeightLG: 48,
      controlHeightSM: 36,
    },
  },
};

export { colors } from './colors';
export { typography } from './typography';


import {
  APP_THEME,
  GLUESTACK_THEME_TOKENS,
  getTabBarPalette,
} from '@/src/components/ui/gluestack-ui-provider/theme';

describe('gluestack theme', () => {
  it('uses the requested brand colors', () => {
    expect(APP_THEME.dark.primary).toBe('#D9EA19');
    expect(APP_THEME.dark.background).toBe('#121616');
  });

  it('maps semantic tokens for NativeWind/Gluestack', () => {
    expect(GLUESTACK_THEME_TOKENS.dark['--color-primary-600']).toBe('217 234 25');
    expect(GLUESTACK_THEME_TOKENS.dark['--color-background-0']).toBe('10 12 12');
  });

  it('returns the tab bar palette from the same source of truth', () => {
    expect(getTabBarPalette('dark')).toMatchObject({
      activeTintColor: '#D9EA19',
      sceneBackgroundColor: '#121616',
    });
  });
});

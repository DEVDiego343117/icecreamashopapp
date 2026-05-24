import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@src/navigation/types';

export function useRootNavigation() {
  const navigation = useNavigation();

  return {
    navigate<Route extends keyof RootStackParamList>(
      ...args: undefined extends RootStackParamList[Route]
        ? [screen: Route] | [screen: Route, params: RootStackParamList[Route]]
        : [screen: Route, params: RootStackParamList[Route]]
    ) {
      const parent = navigation.getParent();
      if (parent) {
        // @ts-expect-error composite navigation
        parent.navigate(...args);
        return;
      }
      // @ts-expect-error fallback
      navigation.navigate(...args);
    },
    goBack: () => navigation.goBack(),
  } as NativeStackNavigationProp<RootStackParamList>;
}

import { useCallback, useState } from "react";
import { Animated } from "react-native";

export const useModalAnimation = (ANIMATION_DURATION = 350) => {
  const [slideAnim] = useState(() => new Animated.Value(300));
  const [fadeAnim] = useState(() => new Animated.Value(0));

  const showAnimatedModalHandler = useCallback(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: ANIMATION_DURATION,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: ANIMATION_DURATION,
        useNativeDriver: true,
      }),
    ]).start();
  }, [slideAnim, fadeAnim, ANIMATION_DURATION]);

  const hideAnimatedModalHandler = useCallback(
    (callBack = () => {}) => {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 300,
          duration: ANIMATION_DURATION,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: ANIMATION_DURATION,
          useNativeDriver: true,
        }),
      ]).start(callBack);
    },
    [slideAnim, fadeAnim, ANIMATION_DURATION],
  );

  return {
    slideAnim,
    fadeAnim,
    showAnimatedModalHandler,
    hideAnimatedModalHandler,
  };
};

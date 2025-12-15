import {useRef} from 'react';
import {Animated} from 'react-native';

export const useModalAnimation = (ANIMATION_DURATION = 350) => {
  const slideAnim = useRef(new Animated.Value(300)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const showAnimatedModalHandler = () => {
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
  };

  const hideAnimatedModalHandler = (callBack = () => {}) => {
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
  };

  return {
    slideAnim,
    fadeAnim,
    showAnimatedModalHandler,
    hideAnimatedModalHandler,
  };
};

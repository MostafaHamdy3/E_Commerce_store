import React, { memo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { scaleFont } from "@/shared/utils/Normalize";

interface EmptyStateProps {
  message: string;
}

const EmptyState = ({ message }: EmptyStateProps) => {
  return (
    <View className="flex-1 justify-center items-center">
      <Text className="text-descColor font-enRg" style={styles.message}>
        {message}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  message: {
    fontSize: scaleFont(16),
  },
});

export default memo(EmptyState);

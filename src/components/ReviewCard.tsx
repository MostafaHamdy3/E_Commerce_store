import React, { memo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { scaleFont } from "../utils/Normalize";
import { Review } from "../services/products";

interface ReviewCardProps {
  review: Review;
}

const ReviewCard = ({ review }: ReviewCardProps) => {
  const renderStars = (rating: number) => {
    const filledStars = Math.round(rating);
    const emptyStars = 5 - filledStars;
    return (
      <View className="flex-row items-center">
        <Text style={[styles.star, { color: "#FFD700" }]}>
          {"★".repeat(filledStars)}
        </Text>
        <Text style={[styles.star, { color: "#D3D3D3" }]}>
          {"★".repeat(emptyStars)}
        </Text>
      </View>
    );
  };

  return (
    <View className="bg-bgContainer rounded-xl p-4 mb-3">
      <View className="flex-row items-center justify-between mb-2">
        <View className="flex-row items-center">
          <View className="w-10 h-10 rounded-full bg-primaryColor items-center justify-center mr-3">
            <Text className="text-white font-enB" style={styles.avatar}>
              {review.reviewerName.charAt(0).toUpperCase()}
            </Text>
          </View>
          <Text className="text-textPrimary font-enB" style={styles.reviewerName}>
            {review.reviewerName}
          </Text>
        </View>
        {renderStars(review.rating)}
      </View>
      <Text className="text-descColor font-enR leading-5" style={styles.comment}>
        {review.comment}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  star: {
    fontSize: scaleFont(18),
  },
  avatar: {
    fontSize: scaleFont(16),
  },
  reviewerName: {
    fontSize: scaleFont(14),
  },
  comment: {
    fontSize: scaleFont(13),
  },
});

export default memo(ReviewCard);

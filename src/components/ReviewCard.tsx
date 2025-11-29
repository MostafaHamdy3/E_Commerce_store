import React, { memo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { scaleFont } from "../utils/Normalize";
import { Review } from "../services/products";

interface ReviewCardProps {
  review: Review;
}

const ReviewCard = ({ review }: ReviewCardProps) => {
  const renderStars = (rating: number) => {
    return "⭐".repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? "⭐" : "");
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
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
          <View>
            <Text className="text-textPrimary font-enB" style={styles.reviewerName}>
              {review.reviewerName}
            </Text>
            <Text className="text-descColor font-enR" style={styles.date}>
              {formatDate(review.date)}
            </Text>
          </View>
        </View>
        <View className="flex-row items-center">
          <Text style={styles.stars}>{renderStars(review.rating)}</Text>
          <Text className="text-textPrimary font-enB ml-1" style={styles.ratingText}>
            {review.rating.toFixed(1)}
          </Text>
        </View>
      </View>
      <Text className="text-descColor font-enR leading-5" style={styles.comment}>
        {review.comment}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  avatar: {
    fontSize: scaleFont(16),
  },
  reviewerName: {
    fontSize: scaleFont(14),
  },
  date: {
    fontSize: scaleFont(11),
  },
  stars: {
    fontSize: scaleFont(12),
  },
  ratingText: {
    fontSize: scaleFont(13),
  },
  comment: {
    fontSize: scaleFont(13),
  },
});

export default memo(ReviewCard);

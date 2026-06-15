import { useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Network } from '@/network';
import { Heart, Minus, ThumbsDown, CircleCheck } from 'lucide-react-taro';

// 投票选项
const OPTIONS = [
  {
    id: 'like',
    label: 'Нравится',
    description: 'Положительное впечатление',
    icon: Heart,
    color: 'text-red-500',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    activeBgColor: 'bg-red-500'
  },
  {
    id: 'neutral',
    label: 'Нейтрально',
    description: 'Ни хорошо, ни плохо',
    icon: Minus,
    color: 'text-gray-500',
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-200',
    activeBgColor: 'bg-gray-500'
  },
  {
    id: 'dislike',
    label: 'Не нравится',
    description: 'Отрицательное впечатление',
    icon: ThumbsDown,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    activeBgColor: 'bg-blue-500'
  }
];

/**
 * 投票首页 - 调查俄罗斯人对中国的印象
 */
const IndexPage = () => {
  const [hasVoted, setHasVoted] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleVote = async (optionId: string) => {
    if (hasVoted || isSubmitting) return;

    setIsSubmitting(true);
    setSelectedOption(optionId);

    try {
      const res = await Network.request({
        url: '/api/vote',
        method: 'POST',
        data: { choice: optionId }
      });

      console.log('投票结果:', res.data);

      if (res.data?.code === 200) {
        setHasVoted(true);
      } else {
        Taro.showToast({
          title: 'Ошибка голосования',
          icon: 'none'
        });
        setSelectedOption(null);
      }
    } catch (error) {
      console.error('投票失败:', error);
      Taro.showToast({
        title: 'Ошибка сети',
        icon: 'none'
      });
      setSelectedOption(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View className="min-h-screen bg-gray-50 flex flex-col">
      {/* 标题区域 */}
      <View className="px-6 pt-12 pb-8">
        <View className="flex justify-center items-center gap-3 mb-6">
          <Text className="text-4xl">🇨🇳</Text>
          <Text className="text-4xl">🇷🇺</Text>
        </View>
        <Text className="block text-center text-2xl font-bold text-gray-900 mb-2">
          Какое у вас впечатление о Китае?
        </Text>
        <Text className="block text-center text-sm text-gray-500">
          Какое у вас впечатление о Китае?
        </Text>
      </View>

      {/* 投票选项区域 */}
      <View className="flex-1 px-6 pb-8">
        {!hasVoted ? (
          <View className="flex flex-col gap-4">
            {OPTIONS.map((option) => {
              const IconComponent = option.icon;
              const isSelected = selectedOption === option.id;

              return (
                <Card
                  key={option.id}
                  className={`${option.bgColor} ${option.borderColor} border-2 transition-all ${
                    isSelected ? 'scale-95 opacity-80' : ''
                  }`}
                >
                  <CardContent className="p-4">
                    <Button
                      className="w-full h-auto py-3 justify-start"
                      variant="ghost"
                      onClick={() => handleVote(option.id)}
                      disabled={isSubmitting}
                    >
                      <View className="flex items-center gap-4 w-full">
                        <View className={`p-3 rounded-full ${isSelected ? option.activeBgColor : 'bg-white'}`}>
                          <IconComponent
                            size={24}
                            color={isSelected ? '#ffffff' : option.color === 'text-red-500' ? '#ef4444' : option.color === 'text-gray-500' ? '#6b7280' : '#3b82f6'}
                          />
                        </View>
                        <View className="flex-1 text-left">
                          <Text className={`block text-lg font-semibold ${isSelected ? 'text-white' : 'text-gray-900'}`}>
                            {option.label}
                          </Text>
                          <Text className={`block text-sm ${isSelected ? 'text-white text-opacity-80' : 'text-gray-500'}`}>
                            {option.description}
                          </Text>
                        </View>
                      </View>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </View>
        ) : (
          /* 投票成功提示 */
          <View className="flex flex-col items-center justify-center py-16">
            <CircleCheck size={64} color="#22c55e" />
            <Text className="block text-2xl font-bold text-gray-900 mt-6 mb-2">
              Спасибо за участие!
            </Text>
            <Text className="block text-base text-gray-500 text-center">
              Ваш голос был записан
            </Text>
          </View>
        )}
      </View>

      {/* 底部提示 */}
      <View className="px-6 pb-8">
        <Text className="block text-center text-xs text-gray-400">
          Опрос проводится в исследовательских целях
        </Text>
      </View>
    </View>
  );
};

export default IndexPage;

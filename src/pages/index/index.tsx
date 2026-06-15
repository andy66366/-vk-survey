import { useState, useEffect } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Network } from '@/network';
import { Heart, Minus, ThumbsDown, CircleCheck } from 'lucide-react-taro';

// 投票统计数据类型
interface VoteStats {
  total: number;
  like: number;
  neutral: number;
  dislike: number;
}

// 投票选项配置
const OPTIONS = [
  {
    id: 'like',
    label: 'Нравится',
    labelCn: '喜欢',
    description: 'Положительное впечатление',
    icon: Heart,
    iconColor: '#ef4444',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    activeBgColor: 'bg-red-500',
    progressColor: 'bg-red-500'
  },
  {
    id: 'neutral',
    label: 'Нейтрально',
    labelCn: '中立',
    description: 'Ни хорошо, ни плохо',
    icon: Minus,
    iconColor: '#6b7280',
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-200',
    activeBgColor: 'bg-gray-500',
    progressColor: 'bg-gray-400'
  },
  {
    id: 'dislike',
    label: 'Не нравится',
    labelCn: '不喜欢',
    description: 'Отрицательное впечатление',
    icon: ThumbsDown,
    iconColor: '#3b82f6',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    activeBgColor: 'bg-blue-500',
    progressColor: 'bg-blue-500'
  }
];

/**
 * 投票首页 - 调查俄罗斯人对中国的印象
 */
const IndexPage = () => {
  const [hasVoted, setHasVoted] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stats, setStats] = useState<VoteStats>({
    total: 0,
    like: 0,
    neutral: 0,
    dislike: 0
  });

  // 获取统计数据
  const fetchStats = async () => {
    try {
      const res = await Network.request({
        url: '/api/vote/stats',
        method: 'GET'
      });

      console.log('统计数据:', res.data);

      if (res.data?.code === 200 && res.data?.data) {
        setStats(res.data.data);
      }
    } catch (error) {
      console.error('获取统计数据失败:', error);
    }
  };

  // 页面加载时获取统计数据
  useEffect(() => {
    fetchStats();
  }, []);

  // 计算百分比
  const getPercentage = (count: number) => {
    if (stats.total === 0) return 0;
    return Math.round((count / stats.total) * 100);
  };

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
        // 投票成功后刷新统计数据
        await fetchStats();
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
      <View className="px-6 pt-12 pb-6">
        <View className="flex justify-center items-center gap-3 mb-4">
          <Text className="text-4xl">🇨🇳</Text>
          <Text className="text-4xl">🇷🇺</Text>
        </View>
        <Text className="block text-center text-2xl font-bold text-gray-900 mb-2">
          Какое у вас впечатление о Китае?
        </Text>
        <Text className="block text-center text-sm text-gray-500">
          您对中国印象如何？
        </Text>
      </View>

      {/* 投票选项区域 */}
      <View className="flex-1 px-6 pb-4">
        {!hasVoted ? (
          <View className="flex flex-col gap-3">
            {OPTIONS.map((option) => {
              const IconComponent = option.icon;
              const isSelected = selectedOption === option.id;
              const count = stats[option.id as keyof VoteStats] || 0;
              const percentage = getPercentage(count);

              return (
                <Card
                  key={option.id}
                  className={`${option.bgColor} ${option.borderColor} border-2 transition-all ${
                    isSelected ? 'scale-95 opacity-80' : ''
                  }`}
                >
                  <CardContent className="p-3">
                    <Button
                      className="w-full h-auto py-2 justify-start"
                      variant="ghost"
                      onClick={() => handleVote(option.id)}
                      disabled={isSubmitting}
                    >
                      <View className="flex items-center gap-3 w-full">
                        <View className={`p-2 rounded-full ${isSelected ? option.activeBgColor : 'bg-white'}`}>
                          <IconComponent
                            size={20}
                            color={isSelected ? '#ffffff' : option.iconColor}
                          />
                        </View>
                        <View className="flex-1 text-left">
                          <View className="flex items-center gap-2">
                            <Text className="text-base font-semibold text-gray-900">
                              {option.label}
                            </Text>
                            <Text className="text-xs text-gray-400">
                              ({option.labelCn})
                            </Text>
                          </View>
                          <Text className="text-xs text-gray-500">
                            {option.description}
                          </Text>
                        </View>
                      </View>
                    </Button>
                    
                    {/* 统计图表 */}
                    <View className="mt-3 pt-3 border-t border-gray-200">
                      <View className="flex items-center justify-between mb-1">
                        <Text className="text-xs text-gray-500">
                          {stats.total > 0 ? `${count} голосов` : 'Нет данных'}
                        </Text>
                        <Text className="text-sm font-bold" style={{ color: option.iconColor }}>
                          {percentage}%
                        </Text>
                      </View>
                      <View className="h-2 bg-white rounded-full overflow-hidden">
                        <View 
                          className={`h-full ${option.progressColor} rounded-full transition-all duration-300`}
                          style={{ width: `${percentage}%` }}
                        />
                      </View>
                    </View>
                  </CardContent>
                </Card>
              );
            })}
          </View>
        ) : (
          /* 投票成功提示 */
          <View className="flex flex-col items-center justify-center py-12">
            <CircleCheck size={64} color="#22c55e" />
            <Text className="block text-2xl font-bold text-gray-900 mt-4 mb-2">
              Спасибо за участие!
            </Text>
            <Text className="block text-base text-gray-500 text-center mb-6">
              Ваш голос был записан
            </Text>
            
            {/* 投票后显示统计结果 */}
            <View className="w-full">
              <Text className="block text-center text-sm text-gray-500 mb-4">
                Результаты опроса / 投票结果
              </Text>
              <View className="flex flex-col gap-3">
                {OPTIONS.map((option) => {
                  const IconComponent = option.icon;
                  const count = stats[option.id as keyof VoteStats] || 0;
                  const percentage = getPercentage(count);

                  return (
                    <Card key={option.id} className={option.bgColor}>
                      <CardContent className="p-3">
                        <View className="flex items-center gap-2 mb-2">
                          <IconComponent size={16} color={option.iconColor} />
                          <Text className="text-sm font-medium text-gray-900 flex-1">
                            {option.label}
                          </Text>
                          <Text className="text-sm font-bold" style={{ color: option.iconColor }}>
                            {percentage}%
                          </Text>
                        </View>
                        <Progress value={percentage} className="h-2" />
                        <Text className="text-xs text-gray-500 mt-1">
                          {count} голосов / {count} 票
                        </Text>
                      </CardContent>
                    </Card>
                  );
                })}
              </View>
              
              <View className="mt-4 text-center">
                <Text className="text-sm text-gray-500">
                  Всего голосов: {stats.total} / 总票数: {stats.total}
                </Text>
              </View>
            </View>
          </View>
        )}
      </View>

      {/* 底部提示 */}
      <View className="px-6 pb-6">
        <Text className="block text-center text-xs text-gray-400">
          Опрос проводится в исследовательских целях
        </Text>
        <Text className="block text-center text-xs text-gray-400 mt-1">
          此调查仅用于研究目的
        </Text>
      </View>
    </View>
  );
};

export default IndexPage;

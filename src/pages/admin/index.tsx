import { useState, useEffect } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Network } from '@/network';
import { Heart, Minus, ThumbsDown, Users, RefreshCw } from 'lucide-react-taro';
import { Button } from '@/components/ui/button';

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
    icon: Heart,
    color: '#ef4444',
    bgColor: 'bg-red-50'
  },
  {
    id: 'neutral',
    label: 'Нейтрально',
    labelCn: '一般',
    icon: Minus,
    color: '#6b7280',
    bgColor: 'bg-gray-50'
  },
  {
    id: 'dislike',
    label: 'Не нравится',
    labelCn: '不喜欢',
    icon: ThumbsDown,
    color: '#3b82f6',
    bgColor: 'bg-blue-50'
  }
];

/**
 * 后台管理页面 - 查看投票统计数据
 */
const AdminPage = () => {
  const [stats, setStats] = useState<VoteStats>({
    total: 0,
    like: 0,
    neutral: 0,
    dislike: 0
  });
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    setLoading(true);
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
      Taro.showToast({
        title: 'Ошибка загрузки',
        icon: 'none'
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  // 计算百分比
  const getPercentage = (count: number) => {
    if (stats.total === 0) return 0;
    return Math.round((count / stats.total) * 100);
  };

  return (
    <View className="min-h-screen bg-gray-50 p-6">
      {/* 标题 */}
      <View className="mb-6">
        <Text className="block text-2xl font-bold text-gray-900 mb-1">
          Результаты опроса
        </Text>
        <Text className="block text-sm text-gray-500">
          投票统计结果
        </Text>
      </View>

      {/* 总票数卡片 */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <View className="flex items-center justify-between">
            <View className="flex items-center gap-4">
              <View className="p-3 bg-blue-100 rounded-full">
                <Users size={24} color="#3b82f6" />
              </View>
              <View>
                <Text className="block text-sm text-gray-500">Всего голосов / 总票数</Text>
                <Text className="block text-3xl font-bold text-gray-900">{stats.total}</Text>
              </View>
            </View>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchStats}
              disabled={loading}
            >
              <RefreshCw size={16} color="#6b7280" />
            </Button>
          </View>
        </CardContent>
      </Card>

      {/* 各选项统计 */}
      <View className="flex flex-col gap-4">
        {OPTIONS.map((option) => {
          const IconComponent = option.icon;
          const count = stats[option.id as keyof VoteStats] || 0;
          const percentage = getPercentage(count);

          return (
            <Card key={option.id} className={option.bgColor}>
              <CardContent className="p-4">
                <View className="flex items-center gap-3 mb-3">
                  <View className="p-2 bg-white rounded-full">
                    <IconComponent size={20} color={option.color} />
                  </View>
                  <View className="flex-1">
                    <Text className="block text-base font-semibold text-gray-900">
                      {option.label}
                    </Text>
                    <Text className="block text-xs text-gray-500">
                      {option.labelCn}
                    </Text>
                  </View>
                  <View className="text-right">
                    <Text className="block text-xl font-bold" style={{ color: option.color }}>
                      {percentage}%
                    </Text>
                    <Text className="block text-xs text-gray-500">{count} 票</Text>
                  </View>
                </View>
                <Progress value={percentage} className="h-2" />
              </CardContent>
            </Card>
          );
        })}
      </View>

      {/* 刷新按钮 */}
      <View className="mt-8">
        <Button
          className="w-full"
          onClick={fetchStats}
          disabled={loading}
        >
          <Text className="text-white">
            {loading ? 'Загрузка...' : 'Обновить данные / 刷新数据'}
          </Text>
        </Button>
      </View>

      {/* 底部提示 */}
      <View className="mt-8">
        <Text className="block text-center text-xs text-gray-400">
          Панель администратора / 管理员面板
        </Text>
      </View>
    </View>
  );
};

export default AdminPage;

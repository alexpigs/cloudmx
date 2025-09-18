/**
 * 推荐卡片组件
 * 
 * 显示智能推荐的配置选项
 * @version 1.0
 * @date 2024-12-17
 */

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Sparkles, TrendingUp, ArrowRight } from 'lucide-react';
import { RecommendationResult } from '../types';

interface RecommendationCardProps {
  recommendations: RecommendationResult[];
  onApplyRecommendation: (recommendation: RecommendationResult) => void;
  loading?: boolean;
}

export function RecommendationCard({ 
  recommendations, 
  onApplyRecommendation, 
  loading = false 
}: RecommendationCardProps) {
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Sparkles className="h-5 w-5 text-yellow-500" />
            <span>智能推荐</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center text-sm text-gray-500 py-4">
            生成推荐中...
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!recommendations || recommendations.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Sparkles className="h-5 w-5 text-yellow-500" />
          <span>智能推荐</span>
        </CardTitle>
        <p className="text-sm text-gray-600">为您推荐更优配置</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {recommendations.map((recommendation, index) => (
            <Card 
              key={index}
              className="border border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50"
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span className="font-medium text-sm">推荐方案 {index + 1}</span>
                      <Badge 
                        className="bg-green-100 text-green-700 text-xs"
                      >
                        {recommendation.score}分
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-gray-700 mb-2">
                      {recommendation.reason}
                    </p>
                    
                    <div className="flex flex-wrap gap-1 mb-3">
                      {recommendation.tags.map((tag, tagIndex) => (
                        <Badge 
                          key={tagIndex}
                          variant="outline" 
                          className="text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Button 
                    size="sm"
                    variant="outline"
                    className="ml-2 border-blue-300 text-blue-700 hover:bg-blue-100"
                    onClick={() => onApplyRecommendation(recommendation)}
                  >
                    <ArrowRight className="h-3 w-3 mr-1" />
                    应用
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default RecommendationCard;

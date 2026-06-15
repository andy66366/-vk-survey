import { Controller, Get, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AppService } from '@/app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('hello')
  getHello(): { status: string; data: string } {
    return {
      status: 'success',
      data: this.appService.getHello()
    };
  }

  @Get('health')
  getHealth(): { status: string; data: string } {
    return {
      status: 'success',
      data: new Date().toISOString(),
    };
  }

  /**
   * 投票接口
   * @param body - { choice: 'like' | 'neutral' | 'dislike' }
   */
  @Post('vote')
  @HttpCode(HttpStatus.OK)
  vote(@Body() body: { choice: string }): { code: number; msg: string; data: null } {
    console.log('收到投票请求:', body);
    
    const { choice } = body;
    
    // 验证投票选项
    if (!['like', 'neutral', 'dislike'].includes(choice)) {
      return {
        code: 400,
        msg: 'Неверный вариант голосования / 无效的投票选项',
        data: null
      };
    }

    // 保存投票
    this.appService.addVote(choice);

    return {
      code: 200,
      msg: 'Голос записан / 投票成功',
      data: null
    };
  }

  /**
   * 获取投票统计接口
   */
  @Get('vote/stats')
  getVoteStats(): { code: number; msg: string; data: { total: number; like: number; neutral: number; dislike: number } } {
    const stats = this.appService.getVoteStats();
    console.log('返回统计数据:', stats);
    
    return {
      code: 200,
      msg: 'Успешно / 获取成功',
      data: stats
    };
  }
}

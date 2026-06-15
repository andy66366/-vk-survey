import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  // 内存存储投票数据
  private votes: Record<string, number> = {
    like: 0,
    neutral: 0,
    dislike: 0
  };

  getHello(): string {
    return 'Hello, welcome to coze coding mini-program server!';
  }

  /**
   * 添加投票
   */
  addVote(choice: string): void {
    this.votes[choice] = (this.votes[choice] || 0) + 1;
    console.log('当前投票统计:', this.votes);
  }

  /**
   * 获取投票统计
   */
  getVoteStats(): { total: number; like: number; neutral: number; dislike: number } {
    const total = this.votes.like + this.votes.neutral + this.votes.dislike;
    return {
      total,
      like: this.votes.like,
      neutral: this.votes.neutral,
      dislike: this.votes.dislike
    };
  }
}

import React, { useState } from 'react';

import { Button, Table } from 'xhm-ui';

const dataSource = [
    {
        id: 'TASK-1042',
        title: '补齐 Table 混合列宽算法',
        progress: '进行中',
        owner: '小红帽',
        updatedAt: '08-07 15:40'
    },
    {
        id: 'TASK-1038',
        title: '验证长标题、窄容器与横向滚动时的表头对齐',
        progress: '待验证',
        owner: '三花猫',
        updatedAt: '08-07 11:20'
    },
    {
        id: 'TASK-1029',
        title: '整理列宽 API 与迁移说明',
        progress: '已完成',
        owner: '哆啦A梦',
        updatedAt: '08-06 18:05'
    }
];

const columns = [
    {
        title: '任务编号 · 136px',
        dataIndex: 'id',
        width: 136,
        fixed: 'left'
    },
    {
        title: '任务标题 · auto',
        dataIndex: 'title',
        minWidth: 220,
        cellStyle: { textAlign: 'left' }
    },
    {
        title: '进度 · 18%',
        dataIndex: 'progress',
        width: '18%'
    },
    {
        title: '负责人 · 16%',
        dataIndex: 'owner',
        percentWidth: 16
    },
    {
        title: '更新时间 · 168px',
        dataIndex: 'updatedAt',
        cellStyle: { width: '168px' },
        fixed: 'right'
    }
];

export default function MixedWidthTableDemo() {
    const [compact, setCompact] = useState(false);

    return (
        <div>
            <Button onClick={() => setCompact(value => !value)}>
                切换为 {compact ? '920px' : '620px'} 容器
            </Button>
            <div
                style={{
                    width: compact ? 620 : 920,
                    maxWidth: '100%',
                    marginTop: 12,
                    transition: 'width 180ms ease'
                }}
            >
                <Table dataSource={dataSource} columns={columns} />
            </div>
        </div>
    );
}

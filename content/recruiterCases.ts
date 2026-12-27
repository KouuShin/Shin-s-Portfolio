interface RecruiterCase {
  title: string;
  summary: string;
  role: string;
  decision: string;
  status: string;
}

export const recruiterCases: Record<string, RecruiterCase> = {
  'ai-check': {
    title: 'AI 明检｜销售学员的一次语音考核',
    summary: '学员收到任务后，与 AI 模拟顾客进行语音对话，再查看评分和改进建议。业务人员在电脑端配置任务与评分维度。',
    role: '我说明考核场景和各角色的目标，由 AI 协助实现原型，再由我试用并检查流程是否符合预期。',
    decision: '结束对话和收到成绩是两个时刻。方案把“评分中”单列为一个状态，让学员知道对话已经结束，成绩仍待生成。',
    status: '现有材料记录了角色流程、评分规则和原型设计。上线情况及学员使用反馈待核实。',
  },
  flow: {
    title: '制造业 AI｜从工程资料到可复核的提取结果',
    summary: '工程师会收到图纸、文档和三维模型文件。流程按文件类型处理资料，再汇总提取结果，供工程师核对。',
    role: '我提出业务背景和处理目标，指导 AI 搭建流程，再对照输入资料检查输出。',
    decision: '流程把资料提取与工程确认分开。图纸可以拆成小图处理，并保留与原图的对应关系，方便工程师回查。',
    status: '已有 Dify 工作流和工具截图，业务验证仍在进行。现阶段可查看流程与原型。',
  },
};

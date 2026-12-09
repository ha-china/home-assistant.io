---
title: "教程：创建你的第一个自动化"
description: "使用可视化编辑器构建你的第一个 Home Assistant 自动化，无需编写代码。"
---

现在你的设备已经连接好了，可以让它们发挥作用了。{% term Automations %}（自动化）能让你的家自主响应各种情况：太阳落山时开灯、所有人离开时调低暖气，或者睡前提醒你关闭车库门。你将使用可视化自动化编辑器来构建它们，因此无需编写任何代码即可跟随本教程操作。

在本教程中，你将创建两个自动化：一个在日落前开灯，另一个在工作日的前一晚稍晚时调暗灯光。

## 在日落前开灯

### 前提条件

- 你已经[安装了 Home Assistant](/home-assistant/installation/)。
- 你已经完成了[入门引导步骤](/home-assistant/getting-started/onboarding/)。
- 你已经按照[添加集成](/home-assistant/getting-started/integration/)的步骤操作。
- 你有一个已集成到 Home Assistant 的灯。
  - 如果你还没有灯，并且不确定买什么，可以试试 [Philips Hue](/home-assistant/integrations/hue/)、[Nanoleaf](/home-assistant/integrations/nanoleaf/)，或支持 [WLED](/home-assistant/integrations/wled/) 的产品。
- 你的灯已分配到某个 {% term area %}（区域），这样你可以一次性打开房间里的所有灯。欲了解更多，请参阅[区域（Areas）](/home-assistant/docs/organizing/areas/)。

### 在日落前自动开灯

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}，选择 **Create automation** > **Create new automation**。
   - 结果：会打开一个空的自动化。
2. 定义什么启动自动化。这就是 {% term trigger %}（触发器）。
   1. 在 **When** 部分，选择 **Add trigger**。
   2. 在搜索框中搜索并选择 **Sunset**。
   3. 在 **Offset** 下，选择 **Before**。
   4. 在 **Duration** 下，输入 30 分钟。
   - 结果：自动化将在日落前 30 分钟启动。
3. 定义自动化做什么。这就是 {% term action %}（动作）。
   1. 在 **Then do** 部分，选择 **Add action**。
   2. 在搜索框中搜索并选择 **Turn on light**。
   3. 在 **Targets** 下，选择 **Add target**，然后选择你的灯所在的区域。
      - 例如，选择 **Living room** 以打开客厅里的所有灯。
4. 要保存自动化，选择 **Save**。输入名称，以及可选的描述，然后再次选择 **Save**。
   - 选择一个具体的名称，这样即使你有很多自动化，也能找到它。
     - 例如，`Turn on living room lights before sunset`。
   - 结果：自动化将在日落前 30 分钟打开灯。想立即看到效果，可以[测试你的自动化](/home-assistant/docs/automation/testing/#testing-your-automation)。

## 在工作日的前一晚调暗灯光

此自动化在工作日的前一晚的特定时间调暗灯光，但仅当灯处于开启状态时。

### 前提条件

- 你已经[安装了 Home Assistant](/home-assistant/installation/)。
- 你已经完成了[入门引导步骤](/home-assistant/getting-started/onboarding/)。
- 你已经按照[添加集成](/home-assistant/getting-started/integration/)的步骤操作。
- 你有一个已集成到 Home Assistant 的可调光灯。
- 你已经设置了 [Workday](/home-assistant/integrations/workday/) 集成，并将 **Offset** 设置为 `1`，这样其传感器就能显示明天是否为工作日。

### 在工作日的前一晚调暗灯光

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}，选择 **Create automation** > **Create new automation**。
   - 结果：会打开一个空的自动化。
2. 设置自动化启动的时间。
   1. 在 **When** 部分，选择 **Add trigger** > **Time** > **Time**。
   2. 选择一个固定时间，并输入该时间。
      - 例如，`21:45`。
3. 添加一个 {% term condition %}（条件），使自动化仅在工作日的前一晚继续执行。
   1. 在 **And if** 部分，选择 **Add condition**。
   2. 在搜索框中搜索并选择 **State**。
   3. 在 **Entity** 中，选择你的工作日传感器。
   4. 在 **State** 中，选择 **On**。
4. 确保仅在灯开启时才调暗。为此，请使用 **If-then** 构建块。
   1. 在 **Then do** 部分，选择 **Add action** > **Blocks** > **If-then**。
   2. 在 **If** 下，选择 **Add condition**，然后搜索并选择 **State**。
   3. 在 **Entity** 中，选择你的灯。在 **State** 中，选择 **On**。
   - 结果：**Then** 下的动作仅在灯开启时才会运行。
5. 定义如何调暗灯光。
   1. 在 **Then** 下，选择 **Add action**，然后搜索并选择 **Turn on light**。
   2. 在 **Targets** 下，选择 **Add target**，然后选择你的灯。
   3. 设置 **Brightness**。根据你的灯，你还可以设置 **Color temperature** 或 **Color**。
6. 要保存自动化，选择 **Save**。输入名称，以及可选的描述，然后再次选择 **Save**。
   - 例如，`Dim living room light the night before a workday`。
7. [测试你的自动化](/home-assistant/docs/automation/testing/#testing-your-automation)。

{% include getting-started/next_step.html step="Presence detection" link="/getting-started/presence-detection/" %}

如果你在完成本教程后想了解更多关于自动化的内容，请参阅以下页面：

- [触发器（Triggers）](/home-assistant/docs/automation/trigger/)
- [条件（Conditions）](/home-assistant/docs/automation/condition/)
- [动作（Actions）](/home-assistant/docs/automation/action/)

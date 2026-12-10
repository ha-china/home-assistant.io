---
title: "教程：创建你的第一个自动化"
description: "使用可视化编辑器构建你的第一个 Home Assistant 自动化，无需编写代码。"
---
在本教程中，你将创建你的第一个 {% term automations %}。自动化让你的家能够自行对事物做出反应：太阳落山时开灯，所有人离开时调低暖气，或者在就寝时间提醒你关上 garage door。你使用可视化自动化编辑器来构建它们，因此无需编写任何代码即可跟随本教程操作。

## 你将构建的内容

你将创建两个自动化。它们彼此独立，因此你可以两个都跟着做，也可以只选其中一个。两者都不需要智能设备。

- 第一个会在每周二向你的购物清单中添加牛奶。
- 第二个会在工作日的前一晚提醒你注意霜冻。

最后，你将拥有两个可以保留或调整的自动化。

在此过程中，你将学到以下内容：

- 如何在可视化编辑器中创建自动化。
- {% term trigger %} 如何启动自动化，以及 {% term condition %} 如何限制它继续执行。
- {% term action %} 如何让某件事发生。
- 如何测试自动化。

## 前提条件

- 你已[安装 Home Assistant](/installation/)。
- 你已完成[入门步骤](/getting-started/onboarding/)，这些步骤已为你设置好购物清单。

## 每周二向购物清单添加牛奶

这个 {% term automation %} 会在每周二早上向你的购物清单添加牛奶，这样你去购物时就不会忘记。

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}，选择 **创建自动化** > **创建新自动化**。
   - 结果：打开一个空白自动化。
2. 定义启动自动化的内容。这就是 {% term trigger %}。
   1. 在 **当** 部分，选择 **添加触发器**。
   2. 搜索并选择 **时间** 触发器。
   3. 选择一个固定时间，并输入该时间。
      - 例如，`08:00`。
   4. 在 **星期几** 下，选择 **星期二**。
   - 结果：自动化会在每周二你选择的时间启动。
3. 定义自动化执行的操作。这就是 {% term action %}。
   1. 在 **然后执行** 部分，选择 **添加动作**。
   2. 在 **按目标** 下，展开 **实体** > **待办清单**，然后选择 **购物清单**。
   3. 从购物清单显示的动作中，选择 **添加待办清单项**。
   4. 在 **项目名称** 中，输入 `Milk`。
4. 要保存自动化，选择 **保存**。输入名称，可选输入描述，然后再次选择 **保存**。
   - 选择一个具体的名称，这样即使你有很多自动化，也能找到它。
     - 例如，`Add milk to the shopping list on Tuesdays`。
5. [测试你的自动化](/docs/automation/testing/#testing-your-automation)，然后检查你的购物清单。
   - 结果：购物清单中新增了一项 **牛奶**。

## 在工作日前一晚收到霜冻警告

这个 {% term automation %} 会在工作日的前一晚、天气已经寒冷时向你发送通知，让你知道第二天早上你的车可能会有霜。

前提条件：

- 你已按照[添加集成](/getting-started/integration/)的步骤操作，并设置了 [Workday](/integrations/workday/) {% term integration %}，将 **偏移** 设置为 `1`，因此它的 {% term sensor %} 会显示明天是否为工作日。
- 你拥有你所在位置的天气预报。相关步骤请参阅[第 2 步：添加天气预报](/getting-started/onboarding_dashboard/#step-2-add-the-weather-forecast)。

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}，选择 **创建自动化** > **创建新自动化**。
   - 结果：打开一个空白自动化。
2. 设置自动化启动的时间。这就是 {% term trigger %}。
   1. 在 **当** 部分，选择 **添加触发器**。
   2. 搜索并选择 **时间** 触发器。
   3. 选择一个固定时间，并输入该时间。
      - 例如，`21:45`。
3. 添加一个 {% term condition %}，使自动化仅在明天是工作日时继续执行。
   1. 在 **并且如果** 部分，选择 **添加条件**。
   2. 在搜索框中，搜索并选择 **状态**。
   3. 在 **实体** 中，选择 {% term sensor %} **Workday**。
      - 如果你在集成教程中给该传感器起了其他名称，请选择那个名称。
   4. 在 **状态** 中，选择 **开启**。
4. 添加第二个条件，使自动化仅在天气已经寒冷时继续执行。
   1. 在 **并且如果** 部分，选择 **添加条件**。
   2. 在搜索框中，搜索并选择 **数值状态**。
   3. 在 **实体** 中，选择你的天气 {% term entity %}。
   4. 在 **属性** 中，选择 **温度**。
   5. 在 **低于** 中，输入一个略高于冰点的温度。
      - 例如，如果你的天气使用 °C，输入 `3`；如果使用 °F，输入 `37`。
   - 结果：自动化仅在明天是工作日且温度低于你输入的值时继续执行。
5. 定义自动化执行的操作。这就是 {% term action %}。
   1. 在 **然后执行** 部分，选择 **添加动作**。
   2. 在搜索框中，搜索并选择 **持久通知：创建持久通知**。
   3. 在 **消息** 中，输入通知的文本。
      - 例如，`Tomorrow is a workday and it is already cold. Your car might be frosty. Bring gloves and an ice scraper.`
6. 要保存自动化，选择 **保存**。输入名称，可选输入描述，然后再次选择 **保存**。
   - 例如，`Frost warning the evening before a workday`。
7. [测试你的自动化](/docs/automation/testing/#testing-your-automation)。
   - 结果：通知会出现在侧边栏的 **通知** 列表中。

## 后续步骤

- 要在手机上收到类似霜冻警告的通知，请安装 [Home Assistant Companion 应用](https://companion.home-assistant.io/)。然后将动作替换为 **发送通知消息**，并选择你的手机作为目标。持久通知仅在 Home Assistant 中显示。
- 进一步了解[触发器](/docs/automation/trigger/)、[条件](/docs/automation/condition/)和[动作](/docs/automation/action/)。

{% include getting-started/next_step.html step="Presence detection" link="/getting-started/presence-detection/" %}

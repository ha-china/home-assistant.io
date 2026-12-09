---
title: "教程：在仪表盘上显示家中平均温度"
description: "一步步构建一个对所有温度传感器求平均值的模板传感器。"
related:
  - docs: /docs/templating/states/
    title: 使用状态
  - docs: /docs/templating/patterns/
    title: 常见模板模式
  - docs: /template-functions/selectattr/
    title: "`selectattr` 过滤器"
  - docs: /template-functions/average/
    title: "`average` 过滤器"
  - docs: /integrations/template/
    title: Template 集成
---

在本教程中，你将构建一个模板 {% term sensor %}（传感器），它将家中所有温度读数平均为一个数字。它非常适合一目了然地查看全屋温度，或基于整体舒适度触发自动化。它会像其他传感器一样显示在你的仪表盘上，并且只要底层温度读数之一发生变化，它就会自动更新。

这是一个经典的第一课模板传感器。你将学习如何从多个实体收集读数、求平均值、对结果进行四舍五入，并将整个流程接入 Home Assistant，成为一个可以在其他任何地方使用的真实传感器。

## 你将构建什么

一个名为 `sensor.home_average_temperature` 的 {% term sensor %}（传感器），你可以将它放置在任何仪表盘上。它显示一个类似 `21.4` °C 的数字，由家中所有温度传感器计算得出。

你会得到一个真实的传感器实体，因此你还可以在自动化中使用它、在历史记录中绘制图表，或从其他模板中引用它。

## 开始之前

你需要：

- Home Assistant 中至少有两个温度传感器。它们的属性中应有 `device_class: temperature`。大多数气候集成会自动设置此项。
- 打开[模板编辑器](/home-assistant/docs/templating/debugging/#the-template-editor)五分钟。

如果你想要华氏度的结果，请参阅底部的[进一步扩展](#going-further)部分。

## 第 1 步：查看你的温度传感器

打开 {% my tools_states title="**Settings** > **Tools** > **States**" %} 并按 `temperature` 过滤。

<!-- screenshot placeholder: Tools > States filtered to temperature sensors -->

你应该会看到一个实体列表，其属性中包含 `device_class: temperature`。状态列以文本形式显示当前读数，例如 `22.5`。

这些就是你的新传感器将要平均的传感器。心里记一下你有多少个。

## 第 2 步：编写求平均值的模板

在 {% my tools_template title="**Settings** > **Tools** > **Template**" %} 中，粘贴以下内容：

{% example %}
template: |
  {{
    states.sensor
    | selectattr('attributes.device_class', 'eq', 'temperature')
    | rejectattr('state', 'in', ['unknown', 'unavailable'])
    | map(attribute='state') | map('float') | average | round(1)
  }}
output: "21.4"
{% endexample %}

这是一行很长的代码。把它当作一句话从左到右阅读：

1. 从所有 `sensor` 实体开始。
2. 只保留 `device_class` 为 `temperature` 的实体。
3. 丢弃任何状态为 `unknown` 或 `unavailable` 的实体。
4. 从每个剩余实体中，只提取 `state` 值。
5. 将每个状态从文本转换为数字。
6. 求平均值。
7. 将结果四舍五入到一位小数。

你的结果应该是一个与你在家里感受到的温度接近的数字。

{% tip %}
如果看到错误，请尝试逐段运行模板。先移除 `| round(1)`，然后是 `| average`，再然后是 `| map('float')`，看看在哪里出错。逐步缩小范围的方法在[调试模板](/home-assistant/docs/templating/debugging/)中有说明。
{% endtip %}

## 第 3 步：把它变成真实的传感器

在编辑器中的一次性模板非常适合测试。要在仪表盘上使用结果，你需要把它变成一个实际的 {% term entity %}（实体）。你可以通过**模板辅助元素**来实现，Home Assistant 会通过用户界面为你创建它。

1. 前往 {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}。
2. 在右下角选择**创建辅助元素**。
3. 选择 **Template**。
4. 选择 **Template a sensor**。

### 填写表单

你会看到一个包含多个字段的表单。按如下方式填写：

- **名称**：`Home average temperature`。这是你在仪表盘和应用中看到的名称，它也用于生成实体 ID（`sensor.home_average_temperature`）。
- **状态模板**：粘贴你在第 2 步中测试过的模板。请原样粘贴，包括 `{{ ... }}` 定界符。
- **测量单位**：`°C`（如果你的传感器报告华氏度，则为 `°F`）。
- **设备类别**：`Temperature`。这告诉 Home Assistant 该传感器代表温度，以便仪表盘和语音助手选择正确的图标并正确处理单位。
- **状态类别**：`Measurement`。这告诉 Home Assistant 该值随时间连续变化，这正是使传感器可以在历史记录中绘制图表的原因。

选择**提交**。你的新传感器立即可用，无需重启。

{% tip %}
如果你以后重命名该辅助元素，只有它的名称会改变。其实体 ID `sensor.home_average_temperature` 保持不变，因此你的仪表盘和自动化会继续正常工作。
{% endtip %}

## 第 4 步：检查它

你的新辅助元素现在会出现在 {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %} 页面上。在列表中找到 `Home average temperature` 并选择它，以打开其 {% term "more info dialog" %}（更多信息对话框）。当前值会显示在那里。

如果值看起来不对，请使用对话框中的三点菜单打开辅助元素的设置并调整模板。更改会立即保存。

## 第 5 步：将它添加到你的仪表盘

1. 以编辑模式打开一个仪表盘。
2. 选择**添加卡片**。
3. 选择 [**Tile**](/home-assistant/dashboards/tile/) 卡片（简洁显示，可选附加内容）或 [**Gauge**](/home-assistant/dashboards/gauge/) 卡片（可视化表盘）。
4. 从实体列表中选择 `sensor.home_average_temperature`。
5. 保存仪表盘。

只要你的任何温度传感器发生变化，该卡片就会自动更新。

## 进一步扩展

一些扩展方式：

- **华氏度**。如果你的温度传感器以华氏度显示数值，模板会对华氏度数值求平均。创建辅助元素时，选择 `°F` 作为**测量单位**。如果你已经用 `°C` 创建了它，请在辅助元素的模板选项中更改单位，而不是在实体设置中。实体设置中的**测量单位**会转换数值，因此它会把你的华氏度数值当作摄氏度处理。模板无需任何更改。
- **按区域**。与其对整个房子求平均，不如将其限制在单个区域。将 `states.sensor` 起始点替换为 `area_entities('living_room')`，并添加一个过滤温度传感器的步骤。请参阅 [`area_entities`](/home-assistant/template-functions/area_entities/)。
- **最高和最低**。再添加两个传感器，使用 [`max`](/home-assistant/template-functions/max/) 和 [`min`](/home-assistant/template-functions/min/) 代替 [`average`](/home-assistant/template-functions/average/)。非常适合查看温差范围。
- **加权平均**。如果你希望卧室恒温器的权重高于车库传感器，你需要更多的模板逻辑。使用带手动权重的 [`for` 循环](/home-assistant/docs/templating/loops-and-conditions/#loops-with-for)可以做到这一点。
- **跳过报告不切实际数值的传感器**。如果一个损坏的传感器报告 `999`，它会扭曲你的平均值。在 `| average` 之前添加一个额外步骤，过滤掉超出合理范围的值。
- **按类型分组**。你可以为湿度构建一个，为气压构建一个，为 CO₂ 构建一个。相同的模板结构，不同的 `device_class` 值。

## 后续步骤

- [使用状态](/home-assistant/docs/templating/states/)页面解释了此处使用的 [`selectattr`](/home-assistant/template-functions/selectattr/)、[`rejectattr`](/home-assistant/template-functions/rejectattr/) 和 [`map`](/home-assistant/template-functions/map/) 过滤器。
- [常见模板模式](/home-assistant/docs/templating/patterns/)页面有更多聚合配方。
- 如果这是你完成的第一个教程，接下来可以尝试[教程：设备需要更换电池时收到通知](/home-assistant/docs/templating/tutorial-battery-alerts/)，以了解自动化中的模板。

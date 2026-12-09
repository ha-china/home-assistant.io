---
title: "楼层"
description: "按楼层对区域进行分组"
related:
  - docs: /docs/organizing/areas/
    title: 区域
  - docs: /docs/organizing/
  - docs: /docs/organizing/labels/
    title: 标签
  - docs: /template-functions/#floor
    title: 在模板中使用楼层
  - docs: /voice_control/aliases/
    title: 为语音助手使用楼层别名
---

Home Assistant 中的楼层是 {% term areas %} 的逻辑分组，用于对应您家中的实际楼层。

设备和实体（entity）不能直接分配给楼层，只能分配给区域。楼层可以在 {% term automations %} 和 {% term scripts %} 中用作 {% term actions %} 的目标。例如，在您上床睡觉时关闭楼下所有灯光。

## 创建楼层

按照以下步骤创建新楼层。

1. 前往 {% my areas title="**Settings** > **Areas, labels & zones**" %} 并选择 **Add** > **Create floor**。
2. 在对话框中，输入楼层详细信息：
   - 为楼层输入**名称**（必填）。
   - 在**层级**下，输入楼层级别。
     - 数字可以为负数。例如，用于地下楼层。
     - 层级决定了默认的楼层图标。它不会改变楼层的排序。要更改排序，请参阅[在内置仪表盘上重新排序楼层](#reordering-floors-on-built-in-dashboards)。
   - 在**图标**下，从 [Material Design Icons (MDI)](https://pictogrammers.com/library/mdi/) 中选择一个图标。
   - 在**区域**下，选择 **Add area** 以添加位于此楼层的区域。
   - 在**别名**下，添加替代名称。
     - 别名是[语音助手](/home-assistant/voice_control/aliases/)用来指代实体、区域或楼层的替代名称。
3. 选择 **Create**。
   - 结果：新楼层已创建。

    ![区域页面上的楼层](/home-assistant/images/organizing/create_floor_02.png)
4. 您也可以稍后[将区域分配给该楼层](/home-assistant/docs/organizing/areas/#assigning-areas-to-floors-and-adding-labels)。

## 在内置仪表盘上重新排序楼层

{% include organizing/reorder-areas.md %}

## 删除楼层

按照以下步骤删除楼层。分配给楼层的区域将变为未分配状态。使用楼层作为目标的 {% term Automations %}、{% term scripts %} 或语音助手将不再工作，因为它们不再有目标。

1. 前往 {% my areas title="**Settings** > **Areas, labels & zones**" %}。
2. 在楼层旁边，选择 **Menu** {% icon "mdi:dots-vertical" %} > **Delete floor**。
3. 要确认，请选择 **Delete**。
   - 结果：楼层已删除。其区域不再分配给任何楼层。
4. 如果您有使用楼层作为目标的 {% term automations %}、{% term scripts %} 或语音助手，则需要更新它们。

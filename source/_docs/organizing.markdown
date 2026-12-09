---
title: "资产分组"
description: "对资产进行分组可以更轻松地找到它们，并允许您在自动化中针对组进行操作。"
related:
  - docs: /docs/organizing/areas/
    title: 区域
  - docs: /docs/organizing/floors/
    title: 楼层
  - docs: /docs/organizing/labels/
    title: 标签
  - docs: /docs/organizing/categories/
    title: 类别
  - docs: /integrations/group/
    title: Group 集成
---

当您拥有更多设备后，您可能希望在自动化中针对整组设备进行操作。同时，在列表中查找项目也变得更具挑战性。

有几种工具可以对您的资产进行分组：[区域](#area)、[楼层](#floor)、[标签](#labels)、[类别](#category)和 [group 集成](#group-integration)。

| 分类              | 自动化目标                        | 实体可以有多个                    |
| ----------------- | -------------------------------- | -------------------------------- |
| 区域              | {% icon "openmoji:check-mark" %} | {% icon "openmoji:cross-mark" %} |
| 楼层              | {% icon "openmoji:check-mark" %} | {% icon "openmoji:cross-mark" %} |
| 标签              | {% icon "openmoji:check-mark" %} | {% icon "openmoji:check-mark" %} |
| 类别              | {% icon "openmoji:cross-mark" %} | {% icon "openmoji:cross-mark" %} |
| Group 集成        | {% icon "openmoji:check-mark" %} | {% icon "openmoji:check-mark" %} |

例如，一个带能耗监测的智能插座是单个设备，但它具有多个不同类型的实体：一个开关实体和一个传感器实体。这些实体中的每一个只能属于一个区域和一个楼层，但它们各自可以有多个标签，并且可以是多个组的成员。

当您将设备分配给某个区域时，它的所有实体都会继承该区域。您可以为单个实体覆盖此设置。例如，您可以将智能插座的传感器实体保留在客厅，而将开关实体分配给厨房。

## 区域

- 对{% term devices %}和{% term entities %}进行分组。
- 可以分配给一个楼层。
- 反映您家中的一个物理区域（或房间）。
- 可以在自动化中使用：允许通过一个动作针对整组设备。例如，关闭客厅的所有灯。

- 区域还可用于自动生成卡片，例如[区域卡片](/home-assistant/dashboards/area/)。

## 楼层

- 对区域进行分组。
- {% term Devices %}和{% term entities %}不能分配给楼层，只能分配给区域。
- 可以包含多个区域。
- 可以在自动化和脚本中作为动作的目标使用。例如，当您上床睡觉时，关闭楼下楼层的所有灯。

<img class="no-shadow" src='/home-assistant/images/organizing/floors.png' alt='Screenshots showing areas settings page, which now also shows the areas grouped by floor.'>

## 标签

- 可以分配给区域、设备、实体、自动化、场景、脚本和辅助元素。
- 可以在自动化和脚本中作为动作的目标使用。
- 标签还可用于筛选表格中的数据。例如，您可以筛选设备列表，仅显示带有 `heavy energy usage` 标签的设备，或者在没有太多太阳能可用时关闭这些设备。

<img class="no-shadow" src='/home-assistant/images/organizing/labels.png' alt='Screenshots showing the new labels assigned to automations.'>

## 类别

- 对表格中的项目进行分组。
- 类别对于每个表格是唯一的。自动化页面可以拥有与场景、脚本或辅助元素设置页面不同的类别。

<img class="no-shadow" src='/home-assistant/images/organizing/categories.png' alt='Screenshots the new categories. Automations are grouped into their categories, making it easier to get an overview or to filter them.'>

## Group 集成

- 旨在将多个实体组合成一个代表该组的实体。
- 组合后的实体也可以拥有区域和标签。
- 一个实体可以是多个组的成员。
- 可以在自动化和脚本中作为动作的目标使用。
- 不像上述其他方法那样协助在 UI 中组织实体。例如，您不能使用 group 集成来排序或筛选其他实体。

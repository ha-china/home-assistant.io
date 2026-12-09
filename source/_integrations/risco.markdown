---
description: 通过 Risco Cloud 将 Risco 报警主机集成到 Home Assistant 的说明。
ha_release: '0.115'
ha_domain: risco
---

此{% term integration %}通过以下两种方式之一连接 Risco 报警主机：

## Risco 云端（推荐）

该集成将通过 [Risco Cloud](https://riscocloud.com/) 连接您的报警主机。
这种方式配置最简单，支持范围广，但基于云端，且需要轮询。

{% important %}
自 2021 年 1 月起，Risco 对其云功能的使用开始收费。
{% endimportant %}

{% tip %}
建议在 Risco 应用/网站中使用普通（非所有者）账户，并在集成中使用另一个不同的普通账户。Risco 对不同用户的并发使用有限制，尤其是当他们的权限级别不同时。
{% endtip %}

将根据类别（Status、Alarm、Trouble 和 Other）创建 4 个传感器来存储事件。每个传感器
以事件时间戳作为状态，并在属性中包含其他事件信息。

如果您有多个站点，则只会使用第一个站点。

## 本地

该集成将在本地连接您的系统。
不依赖云端，更新即时，但设置更复杂。
您需要系统的面板访问码（默认为 5678），此访问码与安装商/分包安装商码不同，对于较旧的型号，
您可能需要将系统与云端断开连接，或者设置一个代理，使您可以同时通过本地和云端连接。

本地版本的集成不支持事件和 `arming` 状态，但会为每个防区提供一个额外的二进制传感器（带有 `_alarmed` 后缀），用于指示该防区当前是否正在触发报警。

{% include integrations/config_flow.md %}

## 选项

您可以在集成面板中相应框内点击 **Options** 来配置其他行为：

{% configuration_basic %}
Require pin code to arm:
  description: 勾选后，通过 Home Assistant 布防时需要输入您的 PIN 码。
Require pin code to disarm:
  description: 勾选后，通过 Home Assistant 撤防时需要输入您的 PIN 码。
Maximum concurrent requests in Risco local:
  description: "数值越低，集成加载越慢。数值越高可能导致错误。仅在使用本地模式时可用。"
{% endconfiguration_basic %}

除了这些选项之外，您还可以在 Home Assistant 报警状态与 Risco 布防模式之间定义自定义映射。
这是可选的，除非您使用分组布防，否则默认映射可能是最佳选择。
这是一个双向映射，意味着您可以映射：

- 当 Risco 以特定模式布防时，您的分区实体将报告的 Home Assistant 状态。
- 从 Home Assistant 使用其某种模式布防时使用哪种布防模式。请注意，在此步骤中，您只能选择在上一步中相互映射的组合。

默认映射：

|Risco 布防模式 | Home Assistant 状态 |
|---|---|
| Arm (AWAY) | Armed Away |
| Partial Arm (STAY) | Armed Home |
| Group A | Armed Home |
| Group B | Armed Home |
| Group C | Armed Home |
| Group D | Armed Home |

反向映射：

|Home Assistant 模式 | Risco 布防模式 |
|---|---|
| Arm Away | Arm |
| Arm Home | Partial Arm |

## 支持的平台

- [报警控制面板](/home-assistant/integrations/alarm_control_panel/)
- [二进制传感器](/home-assistant/integrations/binary_sensor/)
- [传感器](/home-assistant/integrations/sensor/)
- [开关](/home-assistant/integrations/switch/)

{% include integrations/actions.md %}

## 数据更新

通过 Risco Cloud 连接时，该集成每 30 秒{% term polling "polling 轮询" %}一次云端获取报警状态，每 60 秒获取一次事件。本地连接则会在事件发生时从面板接收更新。

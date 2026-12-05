---
title: "概念与术语"
description: "Home Assistant 背后的核心概念：集成、设备、实体、区域和自动化。"
---
现在您已经进入 Home Assistant，让我们来了解最重要的概念。Home Assistant 围绕一小组构建模块构建：集成、设备、实体、区域和自动化。一旦您理解了它们如何组合在一起，平台的其余部分也就迎刃而解了。

## 集成

集成（integration）是让 Home Assistant 能够连接其他软件和平台的软件组件。例如，Philips 旗下名为 Hue 的产品会使用 Philips Hue {% term integration %}，让 Home Assistant 能够与硬件控制器 Hue Bridge 通信。任何连接到 Hue Bridge 的兼容 Home Assistant 的 {% term devices %} 都会作为[设备](#devices)出现在 Home Assistant 中。

![Integrations](/images/getting-started/integrations.png)

一些集成卡片会显示图标：

- 地球图标 <img height="28px" src="/images/getting-started/globe-icon.png" alt="Globe icon"/> 表示该集成需要互联网。
- 文件图标 <img height="28px" src="/images/getting-started/config-file_icon.png" alt="Configuration file icon"/> 表示该集成不是通过用户界面设置的。您可能是在 {% term "`configuration.yaml`" %} 文件中设置的，或者它是另一个集成设置的依赖项。如果您想配置它，需要在 {% term "`configuration.yaml`" %} 文件中进行。
- 自定义图标 <img height="28px" src="/images/getting-started/custom-icon.png" alt="Custom icon"/> 表示这不是官方的 Home Assistant 集成，而是自定义制作的。它可能是从其他来源安装的，例如从 [Marketplace](/integrations/marketplace/)（以前称为 HACS）。

有关兼容 {% term integrations %} 的完整列表，请参阅[集成](/integrations)文档。

添加 {% term integration %} 后，硬件和/或数据会以[设备和实体](#devices)的形式呈现在 Home Assistant 中。

## 设备

设备（device）是对一个或多个 {% term entities %} 的逻辑分组。一个 {% term device %} 可以代表一个物理 {% term device %}，它可以拥有一个或多个传感器。这些传感器以与该 {% term device %} 关联的实体形式出现。例如，一个运动传感器表示为一个 {% term device %}。它可以提供运动检测、温度和光照强度作为 {% term entities %}。实体具有状态，例如检测到运动时为 *detected*（已检测），没有运动时为 *clear*（无运动）。

![Home Assistant device](/images/getting-started/home-assistant-device_01.png)

设备和实体在整个 Home Assistant 中都有使用。举几个例子：

- [仪表盘](/getting-started/onboarding_dashboard/)可以显示某个 {% term entity %} 的状态。例如，灯是开还是关。
- [自动化](#automations)可以由某个 {% term entity %} 的状态变化触发。例如，运动传感器实体检测到运动并触发灯打开。
- 灯的预定义颜色和亮度设置可以保存为[场景](#scenes)。

![Home Assistant device](/images/getting-started/home-assistant-device_02.png)

## 实体

实体（entity）是 Home Assistant 中保存数据的基本构建模块。一个 {% term entity %} 代表 Home Assistant 中的 {% term sensor %}、{% term actor %} 或功能。实体用于监控物理属性或控制其他 {% term entities %}。一个 {% term entity %} 通常是 {% term device %} 或 {% term service %} 的一部分。实体具有 {% term states %}。

<p class='img'><img src='/images/getting-started/entities.png' style='border: 0;box-shadow: none;' alt="Screenshot showing the Entities table">实体表格的截图。每一行代表一个实体。</p>

## 区域

Home Assistant 中的区域（area）是对 {% term devices %} 和 {% term entities %} 的逻辑分组，旨在对应物理世界（即您的家）中的区域（或房间）。例如，`living room`（客厅）区域会对您客厅中的设备和实体进行分组。区域允许您对整组设备执行操作。例如，关闭客厅里的所有灯。
这些是您家中的位置，例如客厅或舞池。区域可以分配给 {% term floors %}。
区域还可用于自动生成的卡片，例如[区域卡片](/dashboards/area/)。

## 自动化

自动化（automation）会在您家中发生某些变化时自动运行一组步骤。例如，在日落时打开客厅的灯。在可视化自动化编辑器中，一个自动化包含三个部分：

- **当**：{% term triggers %}
  - 触发器对变化做出反应并启动自动化，例如，日落时或运动传感器检测到运动时。
- **并且如果**：{% term conditions %}，这是可选的
  - 条件是自动化继续执行所必须满足的测试，例如，有人在家。
- **然后执行**：{% term actions %}
  - 动作是自动化所做的事情，例如，打开灯、发送通知或激活场景。
  - 您还可以在动作之间添加条件。只有当条件为真时，其后的动作才会运行。

要了解 {% term automations %} 的基础知识，请参阅[自动化基础](/docs/automation/basics/)页面，或者亲自尝试[创建一个自动化](/getting-started/automation)。

## 脚本

脚本（script）是保存的步骤列表，在您启动它时运行，例如，通过仪表盘上的按钮、通过 Assist，或从某个 {% term automation %} 启动。一个步骤可以是一个 {% term action %}，例如打开灯，也可以是一个构建模块，例如等待几秒钟。与自动化不同，脚本没有触发器，因此它不会自行启动。当您想从多个地方启动相同的步骤，或者每次向脚本传递不同的值（例如消息或亮度级别）时，脚本非常有用。要了解如何创建和使用脚本，请参阅[脚本](/docs/script/)。

![Scripts](/images/getting-started/script_01.png)

## 场景

场景（scene）允许您为 {% term devices %} 创建预定义的设置。类似于手机上的驾驶模式或汽车中的驾驶员配置文件，它可以改变环境以适合您。例如，您的*观看电影* {% term scene %} 可能会调暗灯光、打开电视并调高音量。这可以保存为一个 {% term scene %}，无需每次都单独设置各个 {% term devices %} 即可使用。

要了解如何使用 {% term scenes %}，请参阅[场景](/integrations/scene/)文档。

![Scenes](/images/getting-started/scene_02.png)

## 应用

应用（App）是与 Home Assistant 在同一系统上运行的应用程序，例如文件编辑器。应用仅在 {% term "Home Assistant Operating System" %} 上可用。详情请参阅[应用与集成](/docs/apps-and-integrations/#apps)。

最常用的应用是那些在 Home Assistant 中提供[文件访问和编辑文件](/docs/configuration/#to-set-up-access-to-the-files-and-prepare-an-editor)功能的应用。

{% include getting-started/next_step.html step="Edit the dashboard" link="/getting-started/onboarding_dashboard/" %}

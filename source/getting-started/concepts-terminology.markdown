---
title: "概念与术语"
description: "Home Assistant 背后的核心概念：集成、设备、实体、区域、自动化和人员。"
---
Home Assistant 围绕一小组构建模块构建：集成、设备、实体、区域、自动化、脚本、场景和人员。

![构建模块之间的关系。集成提供设备或服务以及实体。设备或服务被放置在一个区域中，并包含一个或多个实体。实体可以覆盖其设备或服务的区域。自动化、脚本和场景使用实体、设备和区域。仪表盘显示实体，通常按区域分组。](/home-assistant/images/getting-started/concept-map.svg)

## 集成

集成是允许 Home Assistant 连接到其他软件和平台的软件组件。例如，飞利浦（Philips）的一款名为 Hue 的产品会使用 Philips Hue {% term integration %}，并允许 Home Assistant 与硬件控制器 Hue Bridge 通信。任何连接到 Hue Bridge 的、与 Home Assistant 兼容的 {% term devices %} 都会在 Home Assistant 中显示为[设备](#devices-and-services)。

![集成页面截图，包含 Bluetooth、ESPHome 和 Met.no 等集成的卡片。每张卡片显示该集成拥有多少设备、服务或实体。](/home-assistant/images/getting-started/integrations.png)

一些集成卡片会显示图标：

- 地球图标 {% icon "mdi:web" %} 表示此集成需要互联网。
- 文件图标 {% icon "mdi:file-code-outline" %} 表示此集成不是通过 UI 设置的。您要么在 {% term "`configuration.yaml`" %} 文件中设置了它，要么它是由另一个集成设置的依赖项。如果要配置它，您需要在 {% term "`configuration.yaml`" %} 文件中进行配置。
- 自定义图标 {% icon "mdi:package-variant" %} 表示这不是官方的 Home Assistant 集成，而是自定义制作的。它可以从其他来源安装，例如从[市场](/home-assistant/integrations/marketplace/)（以前称为 HACS）安装。

有关兼容 {% term integrations %} 的完整列表，请参阅[集成](/integrations/)文档。

添加 {% term integration %} 后，硬件和/或数据会在 Home Assistant 中表示为[设备和实体](#devices-and-services)。

## 发现

发现是 Home Assistant 自行查找兼容设备和服务的方式。
它会在您的网络上、插入系统的 USB 适配器上以及通过蓝牙查找它们。
您可以在 {% my integrations title="**Settings** > **Devices & services**" %} 下的 **已发现** 部分看到结果。
**已发现** 部分中显示的项目在您选择 **添加** 并按照屏幕上的步骤操作之前不会被添加。
要了解如何添加集成，请参阅[添加集成](/common-tasks/general/integrations/#adding-an-integration)。

## 设备和服务

设备（device）是对一个或多个 {% term entities %} 的逻辑分组。一个 {% term device %} 可以代表一个物理 {% term device %}，它可以拥有一个或多个传感器。这些传感器以与该 {% term device %} 关联的实体形式出现。例如，一个运动传感器表示为一个 {% term device %}。它可以提供运动检测、温度和光照强度作为 {% term entities %}。实体具有状态，例如检测到运动时为 *detected*（已检测），没有运动时为 *clear*（无运动）。

其中一些分组被称为服务而不是设备。
服务包含不属于硬件的某个对象的实体，例如在线提供商或程序。
例如，Met.no 天气服务提供包含您家天气预报的实体。
在 {% my integrations title="**Settings** > **Devices & services**" %} 下，每个集成显示它拥有多少设备和服务。

![浴室中 Zigbee 运动传感器的设备页面。它显示设备信息、运动、照度和占用传感器实体、一个配置实体、电池电量等诊断实体以及最近活动。](/images/getting-started/home-assistant-device_01.png)

设备和实体在整个 Home Assistant 中都有使用。举几个例子：

- [仪表盘](/home-assistant/getting-started/onboarding_dashboard/)可以显示某个 {% term entity %} 的状态。例如，灯是开还是关。
- [自动化](#automations)可以由某个 {% term entity %} 的状态变化触发。例如，运动传感器实体检测到运动并触发灯打开。
- 灯的预定义颜色和亮度设置可以保存为[场景](#scenes)。

<p class='img' style='padding: 16px'><img src='/images/getting-started/home-assistant-device_02.png' alt="Outdoor area on a dashboard with tiles for a door light, a flood light, a motion sensor, an illuminance sensor, and a temperature graph."></p>

## 实体

实体是 Home Assistant 中保存数据的基本构建模块。一个 {% term entity %} 表示 Home Assistant 中的一个 {% term sensor %}、{% term actor %} 或功能。实体用于监控物理属性或控制其他 {% term entities %}。一个 {% term entity %} 通常是 {% term device %} 或 {% term service %} 的一部分。

每个实体都有一个 {% term state %}：它的当前值。
例如，灯是 `on` 或 `off`，温度传感器显示 `21.5`。
每个实体还有一个实体 ID，例如 `light.living_room_lamp`。
Home Assistant 使用实体 ID 来引用实体，例如在自动化中。
要了解更多信息，请参阅[实体与域](/docs/configuration/entities_domains/)和[状态对象](/docs/configuration/state_object/)。

<p class='img'><img src='/home-assistant/images/getting-started/entities.png' style='border: 0;box-shadow: none;' alt="Entities table">实体表。每一行代表一个实体。</p>

## 区域

Home Assistant 中的区域是对 {% term devices %} 和 {% term entities %} 的逻辑分组，旨在匹配物理世界中的区域（或房间）：您的家。例如，`living room` 区域将您客厅中的设备和实体分组。区域允许您针对整组设备执行动作。例如，关闭客厅中的所有灯。
区域可以分配给 {% term floors %}。
区域也可用于自动生成的卡片，例如[区域卡片](/dashboards/area/)。

## 地理位置区域

地理位置区域是地图上围绕某个地点（例如您的家、办公室或学校）的圆形范围。
Home Assistant 使用地理位置区域进行[存在检测](/getting-started/presence-detection/)，以了解人员所在的位置。
例如，当有人离开家时可以启动自动化。

地理位置区域与[区域](#areas)不同。
区域是您家的一部分，例如厨房或花园，并对其中的设备进行分组。
地理位置区域是地图上的一个位置。

在初始设置期间，Home Assistant 会在您家的位置创建[家庭地理位置区域](/integrations/zone/#about-the-home-zone)。
您可以在 {% my zones title="**Settings** > **Areas, labels & zones**" %} 下添加自己的地理位置区域。
要了解如何添加和编辑地理位置区域，请参阅[地理位置区域](/integrations/zone/)。

## 自动化

自动化（automation）会在您家中发生某些变化时自动运行一组步骤。例如，在日落时打开客厅的灯。在可视化自动化编辑器中，一个自动化包含三个部分：

- **当**：{% term triggers %}
  - 触发器对变化做出反应并启动自动化，例如，日落时或运动传感器检测到运动时。
- **并且如果**：{% term conditions %}，这是可选的
  - 条件是自动化继续执行所必须满足的测试，例如，有人在家。
- **然后执行**：{% term actions %}
  - 动作是自动化所做的事情，例如，打开灯、发送通知或激活场景。
  - 您还可以在动作之间添加条件。只有当条件为真时，其后的动作才会运行。

要了解 {% term automations %} 的基础知识，请参阅[自动化基础](/docs/automation/basics/)页面，或自己尝试[创建自动化](/getting-started/automation/)。

## 脚本

脚本（script）是保存的步骤列表，在您启动它时运行，例如，通过仪表盘上的按钮、通过 Assist，或从某个 {% term automation %} 启动。一个步骤可以是一个 {% term action %}，例如打开灯，也可以是一个构建模块，例如等待几秒钟。与自动化不同，脚本没有触发器，因此它不会自行启动。当您想从多个地方启动相同的步骤，或者每次向脚本传递不同的值（例如消息或亮度级别）时，脚本非常有用。要了解如何创建和使用脚本，请参阅[脚本](/home-assistant/docs/script/)。

![脚本编辑器截图，包含一个 Go to sleep 脚本。其步骤会关闭灯光、锁门、关闭百叶窗、设置恒温器、等待 30 秒并关闭床头灯。](/home-assistant/images/getting-started/script_01.png)

## 场景

场景允许您为 {% term devices %} 创建预定义设置。类似于手机上的驾驶模式或汽车中的驾驶员配置文件，它可以改变环境以适合您。例如，您的 _电影之夜_ {% term scene %} 可以调暗落地灯、打开电视并关闭百叶窗。这可以保存为 {% term scene %}，并且无需每次都设置各个 {% term devices %} 即可使用。

要了解如何使用 {% term scenes %}，请参阅[场景](/home-assistant/integrations/scene/)文档。

![场景编辑器截图，包含一个电影之夜场景。它包含客厅中的电视插座、落地灯和百叶窗。](/home-assistant/images/getting-started/scene_02.png)

## 应用

应用（App）是与 Home Assistant 在同一系统上运行的应用程序，例如文件编辑器。应用仅在 {% term "Home Assistant Operating System" %} 上可用。详情请参阅[应用与集成](/home-assistant/docs/apps-and-integrations/#apps)。

最常用的应用之一是提供 Home Assistant 中[文件访问和编辑文件](/docs/configuration/#to-set-up-file-access-and-prepare-an-editor)功能的应用。

## 人员与用户

在 Home Assistant 中，人员和用户是两种不同的东西：

- 人员代表您家庭中的某个人。Home Assistant 可以跟踪他们的存在，通常通过他们手机上的 {% term "Companion app" %}。Home Assistant 将人员的 {% term state %} 显示为他们所在的 {% term zone %}，例如 **Home**，或者当他们不在任何地理位置区域中时显示为 **Away**。人员可以显示在地图上，并用于 {% term automations %}。
- 用户是登录账户。它是某人用来登录 Home Assistant 的账户。

您家庭中的某个人可以同时拥有两者，也可以只拥有其中一个。
例如，孩子可以是人员而没有用户。此时 Home Assistant 会跟踪孩子的手机，但孩子无法登录。
壁挂式平板电脑可以拥有用户而没有人员。

每个用户具有以下访问级别之一：

- 管理员可以更改设置、添加 {% term integrations %} 并管理其他用户。所有者是在初始设置期间创建的管理员账户。它无法被删除。
- 其他用户可以使用仪表盘，但无法打开 **设置**。

您在 {% my people title="**Settings** > **People**" %} 下管理人员和用户。
要了解如何添加和管理他们，请参阅[人员与用户配置](/docs/configuration/user-configuration/)。

{% include getting-started/next_step.html step="Edit the dashboard" link="/getting-started/onboarding_dashboard/" %}

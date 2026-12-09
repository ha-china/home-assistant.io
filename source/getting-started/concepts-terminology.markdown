---
title: "概念与术语"
description: "Home Assistant 背后的核心概念：集成、设备、实体、区域和自动化。"
---
Home Assistant is built around a small set of building blocks: integrations, devices, entities, areas, automations, scripts, and scenes.

![How the building blocks relate. An integration provides devices or services, and entities. A device or service is placed in an area and contains one or more entities. An entity can override the area of its device or service. Automations, scripts, and scenes use entities, devices, and areas. Dashboards show entities, often grouped by area.](/home-assistant/images/getting-started/concept-map.svg)

## 集成

Integrations are pieces of software that allow Home Assistant to connect to other software and platforms. For example, a product by Philips called Hue would use the Philips Hue {% term integration %} and allow Home Assistant to talk to the hardware controller Hue Bridge. Any Home Assistant compatible {% term devices %} connected to the Hue Bridge would appear in Home Assistant as [devices](#devices-and-services).

![Screenshot of the Integrations page with cards for integrations like Bluetooth, ESPHome, and Met.no. Each card shows how many devices, services, or entities the integration has.](/home-assistant/images/getting-started/integrations.png)

一些集成卡片会显示图标：

- The globe icon {% icon "mdi:web" %} indicates that this integration requires the internet.
- The file icon {% icon "mdi:file-code-outline" %} indicates that this integration was not set up via the UI. You have either set it up in your {% term "`configuration.yaml`" %} file, or it is a dependency set up by another integration. If you want to configure it, you will need to do so in your {% term "`configuration.yaml`" %} file.
- The custom icon {% icon "mdi:package-variant" %} indicates that this is not an official Home Assistant integration but that it was custom made. It could be installed from another source, for example from the [Marketplace](/home-assistant/integrations/marketplace/) (formerly known as HACS).

有关兼容 {% term integrations %} 的完整列表，请参阅[集成](/home-assistant/integrations)文档。

Once an {% term integration %} has been added, the hardware and/or data are represented in Home Assistant as [devices and entities](#devices-and-services).

## Devices and services

设备（device）是对一个或多个 {% term entities %} 的逻辑分组。一个 {% term device %} 可以代表一个物理 {% term device %}，它可以拥有一个或多个传感器。这些传感器以与该 {% term device %} 关联的实体形式出现。例如，一个运动传感器表示为一个 {% term device %}。它可以提供运动检测、温度和光照强度作为 {% term entities %}。实体具有状态，例如检测到运动时为 *detected*（已检测），没有运动时为 *clear*（无运动）。

Some of these groups are called services instead of devices.
A service holds the entities of something that is not a piece of hardware, such as an online provider or a program.
For example, the Met.no weather service provides entities with the weather forecast for your home.
Under {% my integrations title="**Settings** > **Devices & services**" %}, each integration shows how many devices and services it has.

![Home Assistant device](/home-assistant/images/getting-started/home-assistant-device_01.png)

设备和实体在整个 Home Assistant 中都有使用。举几个例子：

- [仪表盘](/home-assistant/getting-started/onboarding_dashboard/)可以显示某个 {% term entity %} 的状态。例如，灯是开还是关。
- [自动化](#automations)可以由某个 {% term entity %} 的状态变化触发。例如，运动传感器实体检测到运动并触发灯打开。
- 灯的预定义颜色和亮度设置可以保存为[场景](#scenes)。

![Home Assistant device](/home-assistant/images/getting-started/home-assistant-device_02.png)

## 实体

实体（entity）是 Home Assistant 中保存数据的基本构建模块。一个 {% term entity %} 代表 Home Assistant 中的 {% term sensor %}、{% term actor %} 或功能。实体用于监控物理属性或控制其他 {% term entities %}。一个 {% term entity %} 通常是 {% term device %} 或 {% term service %} 的一部分。实体具有 {% term states %}。

<p class='img'><img src='/home-assistant/images/getting-started/entities.png' style='border: 0;box-shadow: none;' alt="Entities table">The Entities table. Each line represents an entity.</p>

## 区域

Home Assistant 中的区域（area）是对 {% term devices %} 和 {% term entities %} 的逻辑分组，旨在对应物理世界（即您的家）中的区域（或房间）。例如，`living room`（客厅）区域会对您客厅中的设备和实体进行分组。区域允许您对整组设备执行操作。例如，关闭客厅里的所有灯。
这些是您家中的位置，例如客厅或舞池。区域可以分配给 {% term floors %}。
区域还可用于自动生成的卡片，例如[区域卡片](/home-assistant/dashboards/area/)。

## 自动化

自动化（automation）会在您家中发生某些变化时自动运行一组步骤。例如，在日落时打开客厅的灯。在可视化自动化编辑器中，一个自动化包含三个部分：

- **当**：{% term triggers %}
  - 触发器对变化做出反应并启动自动化，例如，日落时或运动传感器检测到运动时。
- **并且如果**：{% term conditions %}，这是可选的
  - 条件是自动化继续执行所必须满足的测试，例如，有人在家。
- **然后执行**：{% term actions %}
  - 动作是自动化所做的事情，例如，打开灯、发送通知或激活场景。
  - 您还可以在动作之间添加条件。只有当条件为真时，其后的动作才会运行。

要了解 {% term automations %} 的基础知识，请参阅[自动化基础](/home-assistant/docs/automation/basics/)页面，或者亲自尝试[创建一个自动化](/home-assistant/getting-started/automation)。

## 脚本

脚本（script）是保存的步骤列表，在您启动它时运行，例如，通过仪表盘上的按钮、通过 Assist，或从某个 {% term automation %} 启动。一个步骤可以是一个 {% term action %}，例如打开灯，也可以是一个构建模块，例如等待几秒钟。与自动化不同，脚本没有触发器，因此它不会自行启动。当您想从多个地方启动相同的步骤，或者每次向脚本传递不同的值（例如消息或亮度级别）时，脚本非常有用。要了解如何创建和使用脚本，请参阅[脚本](/home-assistant/docs/script/)。

![Screenshot of the script editor with a Go to sleep script. Its steps turn off the lights, lock the doors, close the blinds, set the thermostat, wait 30 seconds, and turn off the bedside lamp.](/home-assistant/images/getting-started/script_01.png)

## 场景

Scenes allow you to create predefined settings for your {% term devices %}. Similar to a driving mode on phones, or driver profiles in cars, it can change an environment to suit you. For example, your _Movie night_ {% term scene %} may dim the floor lamp, switch on the TV, and close the blinds. This can be saved as a {% term scene %} and used without having to set individual {% term devices %} every time.

要了解如何使用 {% term scenes %}，请参阅[场景](/home-assistant/integrations/scene/)文档。

![Screenshot of the scene editor with a Movie night scene. It contains a TV plug, a floor lamp, and blinds in the living room.](/home-assistant/images/getting-started/scene_02.png)

## 应用

应用（App）是与 Home Assistant 在同一系统上运行的应用程序，例如文件编辑器。应用仅在 {% term "Home Assistant Operating System" %} 上可用。详情请参阅[应用与集成](/home-assistant/docs/apps-and-integrations/#apps)。

最常用的应用是那些在 Home Assistant 中提供[文件访问和编辑文件](/home-assistant/docs/configuration/#to-set-up-access-to-the-files-and-prepare-an-editor)功能的应用。

{% include getting-started/next_step.html step="Edit the dashboard" link="/getting-started/onboarding_dashboard/" %}

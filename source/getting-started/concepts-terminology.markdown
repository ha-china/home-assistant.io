---
title: "Concepts and terminology"
description: "The core concepts behind Home Assistant: integrations, devices, entities, areas, automations, and people."
---
Home Assistant is built around a small set of building blocks: integrations, devices, entities, areas, automations, scripts, scenes, and people.

![How the building blocks relate. An integration provides devices or services, and entities. A device or service is placed in an area and contains one or more entities. An entity can override the area of its device or service. Automations, scripts, and scenes use entities, devices, and areas. Dashboards show entities, often grouped by area.](/home-assistant/images/getting-started/concept-map.svg)

## 集成

Integrations are pieces of software that allow Home Assistant to connect to other software and platforms. For example, a product by Philips called Hue would use the Philips Hue {% term integration %} and allow Home Assistant to talk to the hardware controller Hue Bridge. Any Home Assistant compatible {% term devices %} connected to the Hue Bridge would appear in Home Assistant as [devices](#devices-and-services).

![Screenshot of the Integrations page with cards for integrations like Bluetooth, ESPHome, and Met.no. Each card shows how many devices, services, or entities the integration has.](/home-assistant/images/getting-started/integrations.png)

一些集成卡片会显示图标：

- The globe icon {% icon "mdi:web" %} indicates that this integration requires the internet.
- The file icon {% icon "mdi:file-code-outline" %} indicates that this integration was not set up via the UI. You have either set it up in your {% term "`configuration.yaml`" %} file, or it is a dependency set up by another integration. If you want to configure it, you will need to do so in your {% term "`configuration.yaml`" %} file.
- The custom icon {% icon "mdi:package-variant" %} indicates that this is not an official Home Assistant integration but that it was custom made. It could be installed from another source, for example from the [Marketplace](/home-assistant/integrations/marketplace/) (formerly known as HACS).

For a full list of compatible {% term integrations %}, refer to the [integrations](/integrations/) documentation.

Once an {% term integration %} has been added, the hardware and/or data are represented in Home Assistant as [devices and entities](#devices-and-services).

## Discovery

Discovery is how Home Assistant finds compatible devices and services by itself.
It looks for them on your network, on USB adapters plugged into your system, and over Bluetooth.
You see the results under {% my integrations title="**Settings** > **Devices & services**" %}, in the **Discovered** section.
Items shown in the **Discovered** section aren't added until you select **Add** and follow the steps on screen.
To learn how to add an integration, refer to [Adding an integration](/common-tasks/general/integrations/#adding-an-integration).

## Devices and services

设备（device）是对一个或多个 {% term entities %} 的逻辑分组。一个 {% term device %} 可以代表一个物理 {% term device %}，它可以拥有一个或多个传感器。这些传感器以与该 {% term device %} 关联的实体形式出现。例如，一个运动传感器表示为一个 {% term device %}。它可以提供运动检测、温度和光照强度作为 {% term entities %}。实体具有状态，例如检测到运动时为 *detected*（已检测），没有运动时为 *clear*（无运动）。

Some of these groups are called services instead of devices.
A service holds the entities of something that is not a piece of hardware, such as an online provider or a program.
For example, the Met.no weather service provides entities with the weather forecast for your home.
Under {% my integrations title="**Settings** > **Devices & services**" %}, each integration shows how many devices and services it has.

![Device page of a Zigbee motion sensor in the bathroom. It shows the device info, sensor entities for motion, illuminance, and occupancy, a configuration entity, diagnostic entities like the battery level, and the recent activity.](/images/getting-started/home-assistant-device_01.png)

设备和实体在整个 Home Assistant 中都有使用。举几个例子：

- [仪表盘](/home-assistant/getting-started/onboarding_dashboard/)可以显示某个 {% term entity %} 的状态。例如，灯是开还是关。
- [自动化](#automations)可以由某个 {% term entity %} 的状态变化触发。例如，运动传感器实体检测到运动并触发灯打开。
- 灯的预定义颜色和亮度设置可以保存为[场景](#scenes)。

<p class='img' style='padding: 16px'><img src='/images/getting-started/home-assistant-device_02.png' alt="Outdoor area on a dashboard with tiles for a door light, a flood light, a motion sensor, an illuminance sensor, and a temperature graph."></p>

## 实体

Entities are the basic building blocks to hold data in Home Assistant. An {% term entity %} represents a {% term sensor %}, {% term actor %}, or function in Home Assistant. Entities are used to monitor physical properties or to control other {% term entities %}. An {% term entity %} is usually part of a {% term device %} or a {% term service %}.

Every entity has a {% term state %}: its current value.
For example, a light is `on` or `off`, and a temperature sensor shows `21.5`.
Every entity also has an entity ID, such as `light.living_room_lamp`.
Home Assistant uses the entity ID to refer to the entity, for example, in automations.
To learn more, refer to [Entities and domains](/docs/configuration/entities_domains/) and [State object](/docs/configuration/state_object/).

<p class='img'><img src='/home-assistant/images/getting-started/entities.png' style='border: 0;box-shadow: none;' alt="Entities table">The Entities table. Each line represents an entity.</p>

## 区域

An area in Home Assistant is a logical grouping of {% term devices %} and {% term entities %} that are meant to match areas (or rooms) in the physical world: your home. For example, the `living room` area groups devices and entities in your living room. Areas allow you to target actions at an entire group of devices. For example, turning off all the lights in the living room.
Areas can be assigned to {% term floors %}.
Areas can also be used for automatically generated cards, such as the [Area card](/dashboards/area/).

## Zones

A zone is a circle on the map around a place, such as your home, your office, or a school.
Home Assistant uses zones for [presence detection](/getting-started/presence-detection/), to know where people are.
For example, an automation can start when someone leaves home.

Zones are different from [areas](#areas).
An area is a part of your home, such as the kitchen or the garden, and groups the devices in it.
A zone is a location on the map.

During onboarding, Home Assistant creates the [home zone](/integrations/zone/#about-the-home-zone) at the location of your home.
You can add your own zones under {% my zones title="**Settings** > **Areas, labels & zones**" %}.
To learn how to add and edit zones, refer to [Zone](/integrations/zone/).

## Automations

自动化（automation）会在您家中发生某些变化时自动运行一组步骤。例如，在日落时打开客厅的灯。在可视化自动化编辑器中，一个自动化包含三个部分：

- **当**：{% term triggers %}
  - 触发器对变化做出反应并启动自动化，例如，日落时或运动传感器检测到运动时。
- **并且如果**：{% term conditions %}，这是可选的
  - 条件是自动化继续执行所必须满足的测试，例如，有人在家。
- **然后执行**：{% term actions %}
  - 动作是自动化所做的事情，例如，打开灯、发送通知或激活场景。
  - 您还可以在动作之间添加条件。只有当条件为真时，其后的动作才会运行。

To learn the basics about {% term automations %}, refer to the [automation basics](/docs/automation/basics/) page or try [creating an automation](/getting-started/automation/) yourself.

## 脚本

脚本（script）是保存的步骤列表，在您启动它时运行，例如，通过仪表盘上的按钮、通过 Assist，或从某个 {% term automation %} 启动。一个步骤可以是一个 {% term action %}，例如打开灯，也可以是一个构建模块，例如等待几秒钟。与自动化不同，脚本没有触发器，因此它不会自行启动。当您想从多个地方启动相同的步骤，或者每次向脚本传递不同的值（例如消息或亮度级别）时，脚本非常有用。要了解如何创建和使用脚本，请参阅[脚本](/home-assistant/docs/script/)。

![Screenshot of the script editor with a Go to sleep script. Its steps turn off the lights, lock the doors, close the blinds, set the thermostat, wait 30 seconds, and turn off the bedside lamp.](/home-assistant/images/getting-started/script_01.png)

## 场景

Scenes allow you to create predefined settings for your {% term devices %}. Similar to a driving mode on phones, or driver profiles in cars, it can change an environment to suit you. For example, your _Movie night_ {% term scene %} may dim the floor lamp, switch on the TV, and close the blinds. This can be saved as a {% term scene %} and used without having to set individual {% term devices %} every time.

要了解如何使用 {% term scenes %}，请参阅[场景](/home-assistant/integrations/scene/)文档。

![Screenshot of the scene editor with a Movie night scene. It contains a TV plug, a floor lamp, and blinds in the living room.](/home-assistant/images/getting-started/scene_02.png)

## 应用

应用（App）是与 Home Assistant 在同一系统上运行的应用程序，例如文件编辑器。应用仅在 {% term "Home Assistant Operating System" %} 上可用。详情请参阅[应用与集成](/home-assistant/docs/apps-and-integrations/#apps)。

Among the most used apps are the ones that provide [file access and edit files](/docs/configuration/#to-set-up-file-access-and-prepare-an-editor) in Home Assistant.

## People and users

A person and a user are two different things in Home Assistant:

- A person represents someone in your household. Home Assistant can track their presence, usually through the {% term "Companion app" %} on their phone. Home Assistant shows the {% term state %} of a person as the {% term zone %} they are in, for example **Home**, or **Away** when they're in no zone. People can be shown on the map and used in {% term automations %}.
- A user is a login account. It is what someone uses to sign in to Home Assistant.

Someone in your household can have both, or only one.
For example, a child can be a person without a user. Home Assistant then tracks the child's phone, but the child can't sign in.
A wall-mounted tablet can have a user without a person.

Each user has one of the following levels of access:

- Administrators can change settings, add {% term integrations %}, and manage other users. The owner is the administrator account created during onboarding. It can't be deleted.
- Other users can use dashboards, but can't open **Settings**.

You manage people and users under {% my people title="**Settings** > **People**" %}.
To learn how to add and manage them, refer to [People and user configuration](/docs/configuration/user-configuration/).

{% include getting-started/next_step.html step="Edit the dashboard" link="/getting-started/onboarding_dashboard/" %}

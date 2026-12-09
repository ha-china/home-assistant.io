---
description: 关于如何在 Home Assistant 中集成您的 HomeKit 设备的说明。
ha_release: 0.68
ha_domain: homekit_controller
---

[HomeKit](https://developer.apple.com/apple-home/) 设备{% term integration %}允许您将带有“Works with HomeKit”标志的配件连接到 Home Assistant。请勿将此集成与 [HomeKit Bridge](/home-assistant/integrations/homekit/) 集成混淆，后者允许您通过 HomeKit 控制 Home Assistant 设备。

# 添加 HomeKit 设备

将 HomeKit 设备添加到 Home Assistant 有不同的方法：

- [通过以太网或 Wi-Fi](#adding-a-homekit-device-via-ethernet-or-wi-fi)
- [通过蓝牙](#adding-a-homekit-device-through-bluetooth)
- [通过 Thread](#adding-a-homekit-device-through-thread)
  - [使用 Home Assistant 首选的 Thread 网络](#adding-a-homekit-device-to-a-thread-network-via-home-assistant)
  - [使用 Apple Thread 边界路由器](#adding-a-homekit-device-via-apple-thread-border-router)

## 通过以太网或 Wi-Fi 添加 HomeKit 设备

当 HomeKit [兼容设备](#supported-devices)准备好配对时，HomeKit 设备集成会自动检测您网络上的这些设备。

### 前提条件

- 如果您没有 [`default_config`](/home-assistant/integrations/default_config/) 集成，请在您的 {% term "`configuration.yaml`" %} 文件中添加 [`zeroconf`](/home-assistant/integrations/zeroconf/)。
- 找到您的 HomeKit 配对码。配对码位于设备本身或包装上。如果您的设备有屏幕，配对码可能会显示在屏幕上。
  - 如果您没有配对码，则无法找回。在这种情况下，您需要联系制造商以了解可用的选项。
- 确保您的设备已通电。
- 确保设备在您的网络上，但未与其他 HomeKit 控制器配对。根据设备的不同，您需要执行不同的步骤：
  - 如果您的设备尚未加入网络：将设备加入您的网络：
    - 按照制造商的说明将设备加入网络
    - 如果设备仅支持 HomeKit（例如 Koogeek LS1 灯带），请先与 Apple 家庭（Home）应用配对，然后执行下一步。
  - 如果您的设备已在网络中，但已通过 HomeKit 与 Apple 设备配对：请在 Apple 家庭（Home）应用中**移除**该设备。
    - 否则您将无法将其与 Home Assistant 配对。
  - **说明：** 将设备添加到家庭（Home）应用然后再移除它有两个作用：
    - 它会将设备添加到您的网络中。即使您从应用中移除了设备，它仍会保留在网络中。
    - 从应用中移除设备后，设备便可以直接与 Home Assistant 的 HomeKit 设备集成配对。HomeKit 设备一次只能与一个控制器配对。


### 通过以太网或 Wi-Fi 添加 HomeKit 设备

1. 设备应该已在**{% my integrations title="Settings > Devices & services" %}**下被发现。
2. 在 HomeKit 设备集成上，选择**配置**。
     
     ![HomeKit integration](/home-assistant/images/integrations/homekit_controller/homekit_controller_add_01.png)
3. 输入您的 HomeKit 配对码。
   - 将设备添加到一个房间并选择**完成**。
   - 设备现在应该已添加到您的 Home Assistant 实例中。
4. 一旦 Home Assistant 配置为与该设备配合使用，您可以通过 [`HomeKit Bridge`](/home-assistant/integrations/homekit/) 集成将其导出回 Siri 和 Apple 家庭（Home）。

## 通过蓝牙添加 HomeKit 设备

您可以通过[蓝牙](/home-assistant/integrations/bluetooth)将 HomeKit [兼容设备](#supported-devices)添加到 Home Assistant。

### 前提条件

- 找到您的 HomeKit 配对码。配对码位于设备本身或包装上。如果您的设备有屏幕，配对码可能会显示在屏幕上。
   - 如果您没有配对码，则无法找回。在这种情况下，您需要联系制造商以了解可用的选项。
- 如果您的 Home Assistant 实例本身不支持蓝牙，请使用 ESPHome 蓝牙代理。
  - 如果您的 Home Assistant 设备距离您要配对的设备太远，代理也会很有帮助。
- 如果您的 HomeKit 设备之前使用过 {% term Thread %}，或者仍与 iOS 配对，请重置该设备。
  - HomeKit 设备一次只能与一个控制器配对。
  - 如果它之前曾处于 {% term Thread %} 网络中，设备可能会记住其他网络的 {% term Thread %} 凭据。重置可确保设备未连接到任何 {% term Thread %} 网络。

### 通过蓝牙添加 HomeKit 设备

1. 为您的 HomeKit 设备通电。
   - 如果您已启用蓝牙，设备应该会在**{% my integrations title="Settings > Devices & services" %}**下被发现。
2. 在 HomeKit Bridge 集成上，选择**配置**。
     
     ![HomeKit integration](/home-assistant/images/integrations/homekit_controller/homekit_controller_add_01.png)
3. 要配对设备，请输入 HomeKit 配对码。
   - 要配对电池供电的设备，您可能需要按下设备上的按钮将其唤醒。
   - 蓝牙设备的配对时间可能明显长于 IP 设备。
   - 将设备添加到一个房间并**完成**。

## 通过 Thread 添加 HomeKit 设备

本节介绍了将 HomeKit 设备加入 {% term Thread %} 网络的方法：

1. 通过 Home Assistant
2. 通过 Apple Thread 边界路由器

### 通过 Home Assistant 将 HomeKit 设备添加到 Thread 网络

将 HomeKit [兼容设备](#supported-devices)添加到 {% term Thread %} 网络有两种方法：

- 通过 Home Assistant 首选的 {% term Thread %} 网络
- 通过 [Apple Thread 边界路由器](#adding-a-homekit-device-via-apple-thread-border-router)

本节介绍如何通过 Home Assistant 首选的 {% term Thread %} 网络添加设备。

#### 前提条件

- 一台支持 {% term Thread %} 的 HomeKit 设备。包装上的 Thread 标签即表示支持。
- 确保 HomeKit 设备已[通过蓝牙加入](#adding-a-homekit-device-through-bluetooth)。
- **Thread 网络**：要通过 Thread 使用 HomeKit，您需要一个可正常工作的边界路由器。
  - 确保您的 Home Assistant 设备与边界路由器位于同一网络（LAN）中。
  - 确保您想使用的 {% term Thread %} 网络已被 Home Assistant 识别，并在 {% term Thread %} 配置中标记为**首选网络**。
  - 如果您有 Home Assistant Yellow、Connect&nbsp;ZBT-1 或 Connect&nbsp;ZBT-2，您可以启用 Thread 来设置 Open Thread 边界路由器，从而建立 {% term Thread %} 网络。
    - 关于[在 Yellow 上启用 Thread](https://support.nabucasa.com/hc/articles/25742476767517) 的文档
    - 关于[在 Connect ZBT-1 上启用 Thread](https://support.nabucasa.com/hc/sections/26122472719517) 的文档
    - 关于[在 Connect ZBT-2 上启用 Thread](https://support.nabucasa.com/hc/sections/31260019451421) 的文档

#### 通过 Home Assistant 将 HomeKit 设备添加到 Thread 网络

1. 要打开设备配置页面，请在 **HomeKit** 集成上选择该**设备**。
2. 在**诊断**下，您可以看到**Thread 状态**为**已禁用**。
   ![Device configuration page](/home-assistant/images/integrations/homekit_controller/homekit_controller_add_02.png)
3. 要启用 {% term Thread %}，请在**配置**下选择**按下**。这将配置首选的 Thread 凭据。
   - 状态现在已更改：
     - 根据设备类型、网格大小和健康状况，Thread 状态可以是**Child**、**Router**或**Leader**。
       ![Thread status](/home-assistant/images/integrations/homekit_controller/homekit_controller_add_02.png)
   - 就是这样。您的 HomeKit 设备现在通过 {% term Thread %} 进行通信。

### 通过 Apple Thread 边界路由器添加 HomeKit 设备

将 HomeKit [兼容设备](#supported-devices)添加到 {% term Thread %} 网络有两种方法：

- 通过 [Home Assistant 首选的 Thread 网络](#adding-a-homekit-device-to-a-thread-network-via-home-assistant)
- 通过 Apple Thread 边界路由器

本节介绍如何使用 Apple Thread 边界路由器设备（例如 HomePod mini）添加 HomeKit [兼容设备](#supported-devices)。

#### 前提条件

- 一台可以充当 Thread 边界路由器的 Apple 设备，例如 HomePod mini。
- 一台支持 {% term Thread %} 的 HomeKit 设备。包装上的 Thread 标签即表示支持。
- 确保您的 Home Assistant 实例与边界路由器位于同一网络（LAN）中。
- 确保 HomeKit 设备已在 Apple 家庭（Home）应用中配对（使用 iOS 家庭应用）。

#### 通过 Apple Thread 边界路由器添加 HomeKit 设备

1. 从 Apple 家庭（Home）应用中移除 HomeKit 设备。不要重置设备。
   - 这会将 {% term Thread %} 网络详细信息保留在 HomeKit 设备上。
   - 该设备将被 Home Assistant 中的 HomeKit 控制器集成自动发现。
   - 它将通过 {% term Thread %} 显示为已发现的设备。
2. 在**{% my integrations title="Settings > Devices & services" %}**下，在 HomeKit 集成上选择**配置**。

   ![HomeKit integration](/home-assistant/images/integrations/homekit_controller/homekit_controller_add_01.png)

3. 要配对设备，请输入 HomeKit 配对码。配对码位于设备本身或包装上。
   - 要配对电池供电的设备，您可能需要按下设备上的按钮将其唤醒。
   - 蓝牙设备的配对时间可能明显长于 IP 设备。
   - 将设备添加到一个房间并**完成**。
4. 要打开设备配置页面，请在 **HomeKit** 集成上选择该**设备**。
5. 在**诊断**下，检查状态：
   - 根据设备类型、网格大小和健康状况，Thread 状态可以是**Child**、**Router**或**Leader**。
     ![Thread status](/home-assistant/images/integrations/homekit_controller/homekit_controller_add_02.png)
   - 就是这样。您的 HomeKit 设备现在通过 {% term Thread %} 进行通信。

## 支持的设备

Home Assistant 目前支持以下设备类型（也称为*域*）。它们按其默认类型列出。

- 报警控制面板（HomeKit 安防系统）
- 气候（HomeKit 恒温器和空调）
- 遮罩（HomeKit 车库门开启器、窗户或窗帘）
- 灯（HomeKit 灯具）
- 锁（HomeKit 门锁）
- 开关（HomeKit 开关、插座和阀门）
- 数字（HomeKit 阀门时长控制）
- 二进制传感器（HomeKit 运动、门窗、占用、一氧化碳、烟雾、低电量和故障传感器）
- 传感器（HomeKit 湿度、温度、二氧化碳和光照水平传感器）
- 风扇
- 空气质量
- 加湿器（HomeKit 加湿器和除湿器）
- 自动化触发器（HomeKit “无状态”配件，如按钮、遥控器和门铃）

{% note %}
如果您的设备不在此列表中，您仍然可以将其配对，它将显示在设备注册表中。但 Home Assistant 可能不会为它创建实体。
{% endnote %}

该集成将启用推送更新。通过 Wi-Fi 或以太网连接的设备在连接不稳定时可能会退回到仅轮询模式。

### Accessories with several outlets or lights

Home Assistant adds a separate [child device](/home-assistant/docs/configuration/customizing-entities/#parent-and-child-devices) for each outlet on a HomeKit accessory with two or more independently controlled outlets, such as a power strip.
The same applies to an accessory with two or more independently controlled lights, such as a light fixture with several lights.
You can give each child device its own name and {% term area %}.

By default, the full entity name starts with the parent device's name.
If you assign the child device directly to an area, Home Assistant leaves out the parent device's name.

## 'Stateless' switches and sensors

某些 HomeKit 设备（如按钮、遥控器和门铃）没有可以像普通 HomeKit 设备那样读取的传感器——它们只在发生某些事情时通知 Home Assistant。这意味着 Home Assistant 无法为它们显示实体，因为它们没有状态。但它们可以用作[设备自动化](/home-assistant/integrations/device_automation/)。

例如，要添加一个由这些设备之一触发的新自动化，请转到设备注册表 UI 并找到您想用作触发器的设备。点击它以显示其设备注册表条目。您将能够看到设备的型号、制造商和固件版本。您可能会看到相关实体——例如电池传感器。

<p class='img'>
<img src='/home-assistant/images/integrations/homekit_controller/device_automation_start.png' />
</p>

点击按钮以添加自动化。一个弹出窗口将显示可用触发器的列表。

<p class='img'>
<img src='/home-assistant/images/integrations/homekit_controller/device_automation_triggers.png' />
</p>

点击其中一个将带您进入自动化编辑器，并预填一个触发器。如果您的设备支持，您将能够在事件类型之间进行选择——例如短按或长按。

<p class='img'>
<img src='/home-assistant/images/integrations/homekit_controller/device_automation_new.png' />
</p>

当您填写完表单的其余部分以创建自动化后，它将显示在设备注册表中该设备的条目下。

<p class='img'>
<img src='/home-assistant/images/integrations/homekit_controller/device_automation_finish.png' />
</p>

## 使用不安全的设置码配对

一些设备制造商不遵循 HomeKit 规范，会使用固定代码或容易猜到的代码（如 `123-45-678`）进行配对。该集成在配对时会警告此配置的不安全性，并在与配件配对前要求额外确认。请考虑更换一台实现了代码随机化的设备。

## 故障排除

### 我没有 HomeKit PIN 码

当您购买经过认证的支持 HomeKit 的设备时，PIN 码可能在说明书中或配件本身的贴纸上。

像恒温器这样带屏幕的设备可能在包装中根本没有 PIN 码。每次您在 Home Assistant 前端点击“配置”时，您的配件都会生成一个新的配对码并显示在屏幕上。

如果您的设备没有显示屏，并且是在发布后才获得 HomeKit 支持的，您可能没有配对码。处理方式因制造商而异。一些制造商允许您在其 iOS 应用中查看配对码。另一些则强制您使用其应用来配置 HomeKit，并且不让您获得配对 PIN——目前您将无法在这些设备上使用该集成。

如果您丢失了 PIN 码，您可能无法配对您的配件。您应该联系制造商，看看是否有解决办法。

### Home Assistant 无法发现我的设备

对于 IP 配件，Home Assistant 只能找到已与您的设备位于同一网络上的设备。如果配件基于 Wi-Fi 且没有用于将其加入 Wi-Fi 网络的用户界面，您将需要一台 Apple HomeKit 控制器设备（iPhone 或 iPad）。您应该先将其与控制器配对，然后在 UI 中移除配对（但不要重置配件本身）。这会使配件保留在您的 Wi-Fi 网络上但处于未配对状态，然后 Home Assistant 就能找到它。

Home Assistant 只能找到尚未配对的配件。即使您重置了 Home Assistant 配置，配件仍会认为自己已配对，您将无法在 Home Assistant 中使用它。您应该按照制造商的说明重置配件。有些设备有“重置 HomeKit”选项，有些可能需要完全重置。

如果您的设备与 Home Assistant 位于不同的 VLAN，您必须有一个 mDNS 反射器才能使发现和配对正常工作。

检查您的设备是否可以通过 mDNS 工具看到。如果您熟悉命令行，可以从您的 Home Assistant 安装中运行 `netdisco`：

```bash
python3 -m netdisco
Discovered devices:
homekit:
[ {'host': '192.168.17.5',
  'hostname': 'Philips-hue.local.',
  'name': 'Philips hue - xxxx',
  'port': 8080,
  'properties': {'c#': '21',
                 'ci': '2',
                 'ff': '1',
                 'id': 'AA:BB:CC:DD:EE:FF',
                 'md': 'BSB002',
                 'pv': '1.1',
                 's#': '1',
                 'sf': '0'}},
```

Home Assistant 不使用 `netdisco` 来发现 HomeKit 设备，因此如果它看不到您的设备，问题更可能出在环境而不是 Home Assistant 本身。

或者，如果您不太熟悉命令行，可以使用适用于 [Mac](https://apps.apple.com/app/id1381004916) 或 [iOS](https://apps.apple.com/app/id305441017) 的 Discovery、Android 的 [Service Browser](https://play.google.com/store/apps/details?id=com.druk.servicebrowser) 或 [All My Lan](https://apps.microsoft.com/store/detail/all-my-lan/9WZDNCRDN19V)。这些工具的诊断价值较低，因为它们不是从网络上与 Home Assistant 相同的位置运行的。即使在此工具中可见，仍可能是网络问题。它们有时可以提供线索。

当发现工具给出 IP 时，请检查它是否符合您的预期（例如与路由器中的 DHCP 租约进行比较）。您能 ping 通它吗？如果不能，则说明您有网络问题。

一些用户报告说他们的网络配置干扰了在 Home Assistant 中使用 HomeKit 设备。症状各不相同，包括发现功能完全不起作用或不稳定（有时有效，有时无效）。这不仅与所使用的硬件非常相关，还与其配置方式有关，遗憾的是我们无法建议合适的设置。例如，我们看到 IGMP Snooping 既被指责为问题的原因，也被建议作为解决方法。

### 即使我没有 Apple 设备，集成也在我的网络上发现设备

这完全正常。与许多其他商业 IoT 产品不同，HomeKit 协议是一种本地离线协议，不依赖 Apple 生态系统即可运行。您不需要 Apple 在线账户即可使用“Works with HomeKit”设备。某些 Wi-Fi 设备可能需要短暂使用 iOS 设备才能将其接入您的 WiFi，但除此之外，您的网络上不需要任何 Apple 硬件。

许多 IoT 设备在发布后会获得 HomeKit 升级。这可能意味着您的设备开始在 Home Assistant 中显示为 `homekit_controller` 设备，即使您购买时它并不支持 HomeKit。对于您来说，这可能比原生集成是更好的选择。例如，许多气候设备只有在线 API 和 HomeKit API。HomeKit API 可能不会公开您习惯使用的所有设置和控制，但如果您的互联网连接中断或云服务消失，它也不会失效。

### 我的日志中有一条关于集成跳过更新的警告

您可能会看到如下所示的日志条目：

```log
HomeKit device update skipped as previous poll still in flight
```

在这些情况下，集成本身不太可能是直接原因。这是一项安全功能，用于避免使您的 Home Assistant 实例过载。这意味着 Home Assistant 尝试轮询您的配件，但上一次轮询仍在进行中。这意味着轮询您的配件耗时超过 1 分钟。这可能由以下几种原因造成：

- 您的 Home Assistant 实例有太多阻塞的同步集成。所有同步集成共享一个线程池，如果有很多任务要在其上运行，它们将被排队，从而导致延迟。在最坏的情况下，这个队列的积压速度可能快于清空速度。更快的硬件可能有帮助，但您可能需要禁用一些集成。
- 您与配件的网络连接不佳，集成无法可靠地访问配件。这可能需要更改您的网络设置以改善 Wi-Fi 覆盖或更换损坏的线缆。
- 配件本身存在问题，导致间歇性的网络问题。

在这些情况下，集成将跳过轮询，以避免在您的实例中积压反向压力。

### 我看不到为“无状态”配件生成的任何事件

这是预期行为。在 Home Assistant 中使用无状态配件（如某些门铃、按钮或遥控器）的唯一方式是通过设备自动化。Home Assistant 不会为设备自动化触发器创建重复事件，因此例如您将无法在 {% my tools_events title="**Settings** > **Tools** > **Events**" %} 中查看它们。

### Home Assistant 看不到我的 Homebridge 设备

在您的 Homebridge 设置/配置中，请确保使用的是 `ciao` 而不是 `Bonjour-HAP`。`Bonjour-HAP` 已不再被 `homebridge` 推荐，被视为损坏/不受支持。

---
description: 将 LCN 组件与 Home Assistant 集成的说明。
ha_release: 0.85
ha_domain: lcn
---

Home Assistant 的 **LCN** {% term integration %}（集成）允许您连接到 [LCN](https://www.lcn.eu/) 硬件设备。

## 前提条件

- 该集成需要一个未使用的 LCN-PCHK 耦合软件许可证（版本 >2.8）以及一个 LCN 硬件耦合器。
- 或者，也可以使用提供至少两个 PCHK 许可证的 LCN-VISU 或 LCN-PKE 耦合器。
通过这种设置，可以向 LCN 模块发送命令以及从 LCN 模块接收命令。

`lcn` 集成允许连接到多个硬件耦合器。对于每个耦合器，都需要创建一个新的集成条目。

{% include integrations/config_flow.md %}

要设置该集成，您需要提供以下信息：

{% configuration_basic %}
Name:
  description: "用于标识集成条目的名称"
IP address:
  description: "PCHK 服务器的 IP 地址或主机名"
Port:
  description: "PCHK 服务器使用的端口"
Username:
  description: "在 PCHK 服务器上进行授权的用户名"
Password:
  description: "在 PCHK 服务器上进行授权的密码"
Segment coupler scan attempts:
  description: "在您的安装中查找段耦合器的尝试次数。如果并非所有段耦合器都能被正确识别，请增加此数字。如果您的安装中没有段耦合器，请将此数字保持为 0。"
Dimming mode:
  description: "用于所有 LCN 模块输出调光的步数。此设置取决于系统，并取决于所安装 LCN 模块的功能。"
Request acknowledgement from modules:
  description: "LCN 模块可以为接收到的命令发送确认消息。如果未收到此确认，命令将被重新发送。但是，启用确认会增加总线流量，如果安装中有许多模块，可能会导致消息丢失。"
{% endconfiguration_basic %}

## 支持的设备类型

目前 Home Assistant 中支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [气候](#climate)
- [卷帘](#cover)
- [灯](#light)
- [场景](#scene)
- [传感器](#sensor)
- [开关](#switch)

{% note %}
已实现的平台并未涵盖 LCN 系统的全部功能。
因此，`lcn` 集成提供了多种[事件](#events)、[设备触发器](#device-triggers)和[动作](#actions)。
它们非常适合在自动化脚本中使用，或用于 `template` 平台。
{% endnote %}


## 设置设备和实体

`lcn` 硬件模块和组由 Home Assistant *设备*表示。每个 `lcn` 模块的外围设备由 Home Assistant *实体*表示。外围设备例如是模块的输出端口、继电器和变量。请参阅每个[平台](#platforms)的说明，以了解哪个外围设备应使用哪个实体。

`lcn` 设备和实体的配置完全通过 Web 用户界面（配置面板）完成。

将该集成添加到 Home Assistant 后，您可以在 [LCN 集成页面](https://my.home-assistant.io/redirect/integration/?domain=lcn)上选择相应集成条目旁边的**配置**按钮来访问 `lcn` 配置面板。

![集成配置](/home-assistant/images/integrations/lcn/lcn_integration_configuration.png)

## 配置面板

在 LCN 配置面板中，您可以在 Home Assistant 内配置您的 LCN 模块、组和实体。

![LCN 配置面板](/home-assistant/images/integrations/lcn/lcn_device_page.png)

### 配置设备

您可以直接从配置面板添加和删除模块和组。添加后，它们将作为设备出现在 Home Assistant 中，可用于在脚本或自动化中触发[特定动作](#actions)。有关示例，请参阅[自动化和脚本中的动作](/home-assistant/docs/automation/action/)。

**模块 / 组**选项卡提供已配置的 LCN 模块和组的概览，显示它们的名称、ID 和段 ID。LCN 配置面板会尝试从 LCN 模块派生名称；如果模块没有名称或属于某个组，则会分配一个标准名称。

#### 扫描模块

要启动对总线上 LCN 模块的扫描，请在右上角选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**扫描模块**。
- **结果**：此过程会轮询每个模块的名称和序列号。
- 当收到所有模块的响应后，它们将列在设备列表中。
- 扫描模块可能需要几秒钟。过程完成后，弹出对话框将自动关闭。

#### 添加设备

如果模块扫描失败或模块在总线上不可用，您可以手动添加它。组也可以手动创建。

1. 要手动添加模块或组，请选择**创建模块/组**按钮。
2. 选择您要添加模块还是组，并输入所需的 `segment id` 和模块/组 `id`。

    ![创建模块/组对话框](/home-assistant/images/integrations/lcn/lcn_create_device.png)
3. 要添加新设备，请选择**创建**。

#### 删除设备

要删除单个设备，请选择其旁边的垃圾桶图标。
- **结果**：这将从设备列表和 Home Assistant 中删除该设备，包括所有关联的实体。

要一次删除多个设备，请启用选择模式。选择所需的条目，然后在右上角选择**删除所选**。

### 配置实体

为所有设备配置的实体列在**实体**选项卡中。

要查看特定设备（模块或组）的实体，请在**模块 / 组**选项卡中选择该设备条目。
  - **结果**：将打开**实体**选项卡，显示所选设备的实体。
  - 要应用自定义过滤器，请启用过滤选项。

  ![创建模块/组对话框](/home-assistant/images/integrations/lcn/lcn_entities_page.png)

#### 添加实体

1. 要创建新实体，请选择**创建实体**。
2. 从下拉菜单中，选择要为其创建实体的模块或组。
    - 如果应用了单个模块或组过滤器，它将被预先选中。

      ![创建实体对话框](/home-assistant/images/integrations/lcn/lcn_create_entity.png)
3. 为实体选择域（平台）并输入名称。
    - 您稍后可以在 Home Assistant 实体设置中更改此名称。
4. 根据所选的域，将显示其他选项。要将实体添加到列表和 Home Assistant，请输入所需信息并选择**创建**。

#### 删除实体

要删除单个实体，请选择其旁边的垃圾桶图标。
- **结果**：这将从列表和 Home Assistant 中删除该实体。

要删除多个实体，请启用选择模式，选择所需的条目，然后在右上角选择**删除所选**。

#### 显示实体属性

创建实体后，您可以查看和配置其属性。

在实体列表中选择该实体。
  - 这将打开 Home Assistant 实体属性对话框，允许您像在通用 Home Assistant 实体配置面板中那样配置实体。

## 平台

### 二进制传感器

`lcn` 二进制传感器平台允许监控以下 [LCN](https://www.lcn.eu/) 二进制数据源：

- 二进制硬件传感器

二进制传感器可用于自动化脚本中，或与 `template` 平台结合使用。

### 气候

`lcn` 气候平台允许控制 [LCN](https://www.lcn.eu/) 气候调节器。
此平台依赖于模块调节器的正确配置，这必须在 LCN-PRO 编程软件中完成。
您至少需要指定当前温度的变量和目标温度的设定点变量。
如果控制设置为可锁定，则可以打开/关闭调节器。

{% tip %}
如果您打算将调节工作交给 Home Assistant，您应该考虑将[通用恒温器](/home-assistant/integrations/generic_thermostat/)与 [LCN 传感器](#sensor)和 [LCN 开关](#switch)结合使用。
{% endtip %}

### 卷帘

`lcn` 卷帘平台允许控制已配置为电机控制器的 [LCN](https://www.lcn.eu/) 继电器和输出端口。
请参阅[电机表](#motors)以了解哪个电机使用哪个模块外围设备。

仅适用于固件版本早于 190C 的模块：<br>
配置允许可选地定义反向时间。这是在切换电机电流期间等待的时间。
仅在使用模块的输出端口驱动卷帘时才应定义反向时间。对于所有其他配置，反向时间必须在 LCN Pro 软件中定义。
对于反向时间，您可以选择以下常量之一：`RT70`（70ms）、`RT600`（600ms）、`RT1200`（1.2s）。

{% important %}
如果您使用模块的输出端口进行电机控制，请确保您已在 LCN Pro 软件中将输出端口配置为电机控制器！
否则，输出端口之间不会相互联锁，您将面临损坏电机的风险。
{% endimportant %}

### 灯

`lcn` 灯平台允许控制以下 [LCN](https://www.lcn.eu/) 端口：

- （可调光的）输出端口
- 继电器

### 场景

`lcn` 场景平台允许激活之前编程的 [LCN](https://www.lcn.eu/) 场景。

### 传感器

`lcn` 传感器平台允许监控以下 [LCN](https://www.lcn.eu/) 数据源：

- 变量
- 调节器设定点
- 阈值
- S0 输入
- LED 状态
- 逻辑运算状态

传感器可用于自动化脚本中，或与 `template` 平台结合使用。

{% important %}
请确保 LCN 模块已正确配置以提供所请求的值。
否则，模块可能会表现出意外行为或返回错误消息。
{% endimportant %}

### 开关

`lcn` 开关平台允许控制以下 [LCN](https://www.lcn.eu/) 端口：

- 输出端口
- 继电器
- 调节器的锁定状态
- 按键的锁定状态

## 附加功能

### 应答器、指纹传感器和密码锁

要使用 LCN 应答器、指纹传感器或密码锁，请确保在 LCN-PRO 软件中启用并正确配置相应模块的 I-port 属性。
LCN 应答器、指纹和密码锁由一个六位十六进制代码标识（例如 *123abc*）。
如果接收到代码，将触发相应的事件（[应答器事件](#event-lcn_transponder)、[指纹事件](#event-lcn_fingerprint)、[密码锁事件](#event-lcn_codelock)），
并可用于触发自动化。
或者，您可以使用相应的[设备触发器](#device-triggers)。

示例：

此示例展示了如何使用 Home Assistant 的模板引擎提取 `event_data` 并在条件中使用。
在应答器事件上触发，并确保接收到的代码在给定列表中：

```yaml
automation:
  triggers:
    - trigger: event
      event_type: lcn_transponder
  conditions: "{{ trigger.event.data.code in ['aabbcc', 'ddeeff', '112233'] }}"
  actions:
    ...
```

更多示例可以在[事件部分](#events)中找到。

### 遥控器

要使用 LCN 遥控器（例如 LCN-RT 或 LCN-RT16），请确保在 LCN-PRO 软件中启用相应模块的 I-port 属性，并将其行为正确配置为“IR access control”（红外访问控制）。
在此配置下，每个遥控器都由一个六位十六进制代码标识（例如 *123abc*）。
如果接收到来自遥控器的命令，将触发相应的事件（[应答器事件](#event-lcn_transponder)），
并可用于触发自动化。除了发送的代码外，还会传输按下的按键和按键动作。
或者，您可以使用相应的[设备触发器](#device-triggers)。

示例可以在[事件部分](#events)中找到。

### 发送给 PCHK 主机（Home Assistant）的 LCN 命令

LCN 模块不仅可以被编程为向其他模块/组发送命令，还可以向 LCN 集成中配置的 PCHK 主机发送命令。这些命令会直接传递给 Home Assistant 并可以进行评估。仅支持 *send keys*（旧版）命令。

在 LCN-PRO 中，将 *send keys* 命令（仅支持“A-C former command”）编程到某个按键上。对于目标地址，
手动输入 PCHK 主机 id（默认：4）。根据需要选择按键和按键动作。

当接收到 *send keys* 命令时，LCN 集成将为每个配置的按键触发一个 [send keys 事件](#event-lcn_send_keys)。
这些事件可用于触发自动化。
或者，您可以使用相应的[设备触发器](#device-triggers)。

示例可以在[事件部分](#events)中找到。

{% note %}
仅评估从模块的物理按键发送的命令。LCN-PRO 软件中的“Test command”按钮不会被评估，因此不能用于测试目的。
{% endnote %}

## 事件

LCN 系统中有一些功能并未由该集成为常规实体公开，而是作为事件公开。
例如遥控器（发射器）的按键按下、应答器检测、指纹传感器以及所谓的 *send keys* 事件。

{% tip %}
如果您觉得在脚本化自动化中处理事件很困难，您也可以使用[设备触发器](#device-triggers)，
它可以通过 UI 进行自动化设计。
{% endtip %}

所有事件在其 `event_data` 中都有一些共同的属性，用于标识发送的 LCN 硬件模块（例如，应答器所连接的模块）：

| 事件负载 | 描述 | 值 |
| ------------- | -------------------------------- | ------ |
| `device_id`   | LCN 模块的内部设备 id | string |
| `segment_id`  | 模块的段 id | 5..128 |
| `module_id`   | 模块 id | 5..254 |

此外，每个事件都有其自己的特殊属性，如下所述。
所有特殊属性都是可选的，可以用作补充过滤器。

### 事件：`lcn_transmitter`

如果接收到 LCN 遥控器命令，将触发 `lcn_transmitter` 事件。

| 特殊负载 | 描述 | 值 |
| --------------- | ---------------- | ---------------------- |
| `code`          | 发射器代码 | string（6 个十六进制值） |
| `level`         | 按键层级 | 0..4 |
| `key`           | 按键 | 0..4 |
| `action`        | 按键动作 | `hit`、`make`、`break` |

示例：

只要接收硬件连接到段 0 中的模块 7，当代码为 *123abc* 的遥控器上的任何按键被 `hit` 时，触发器就会触发。

```yaml
automation:
  triggers:
    - trigger: event
      event_type: lcn_transmitter
      event_data:
        segment_id: 0
        module_id: 7
        code: 123abc
        action: hit
```

### 事件：`lcn_transponder`

如果接收到 LCN 应答器命令，将触发 `lcn_transponder` 事件。

| 特殊负载 | 描述 | 值 |
| --------------- | ---------------- | --------------------- |
| `code`          | 应答器代码 | string（6 个十六进制值） |

示例：

只要在任何硬件模块上检测到代码为 *123abc* 的应答器，触发器就会触发。

```yaml
automation:
  triggers:
    - trigger: event
      event_type: lcn_transponder
      event_data:
        code: 123abc
```

### 事件：`lcn_fingerprint`

如果接收到 LCN 指纹命令，将触发 `lcn_fingerprint` 事件。

| 特殊负载 | 描述 | 值 |
| --------------- | ---------------- | --------------------- |
| `code`          | 指纹代码 | string（6 个十六进制值） |

示例：

只要在任何硬件模块上检测到代码为 *123abc* 的指纹，触发器就会触发。

```yaml
automation:
  triggers:
    - trigger: event
      event_type: lcn_fingerprint
      event_data:
        code: 123abc
```

### 事件：`lcn_codelock`

如果接收到 LCN 密码锁命令，将触发 `lcn_codelock` 事件。

| 特殊负载 | 描述 | 值 |
| --------------- | -------------- | --------------------- |
| `code`          | 密码锁代码 | string（6 个十六进制值） |

示例：

只要在任何硬件模块上激活了代码为 *123abc* 的密码锁，触发器就会触发。

```yaml
automation:
  triggers:
    - trigger: event
      event_type: lcn_codelock
      event_data:
        code: 123abc
```

### 事件：`lcn_send_keys`

如果 PCHK 主机接收到 *send keys* 命令，将触发 `lcn_send_keys` 事件。

| 特殊负载 | 描述 | 值 |
| --------------- | ----------- | ---------------------- |
| `key`           | LCN 按键 | a1..c8 |
| `action`        | 按键动作 | `hit`、`make`、`break` |

示例：

只要 PCHK 主机接收到对按键 `a1` 发出 `hit` 的命令，触发器就会触发。

```yaml
automation:
  triggers:
    - trigger: event
      event_type: lcn_send_keys
      event_data:
        key: a1
        action: hit
```

## 设备触发器

为了简化在自动化中使用事件，LCN 集成将它们公开为设备触发器。
这些设备触发器可以在 Home Assistant 的自动化编辑器中选择。

创建新自动化后，选择*设备*作为触发器类型，并在设备列表中搜索预计会引发该事件的模块。您可以选择触发器类型并配置其
属性。如果某个属性是可选的，它将被视为触发器的补充过滤器。
有关属性的说明，请参阅相应的[事件](#events)。

{% tip %}
LCN 动作通过其 `device_id` 寻址到设备。在自动化和脚本中获取 LCN 模块 `device_id` 的一种简单方法是使用带有 [`device_id()` 函数](/home-assistant/template-functions/#device)的模板。这使您可以从在前端显示或在 LCN-PRO 软件中配置的模块名称中找到 `device_id`。

```yaml
action: lcn.pck
data:
  device_id: "{{ device_id('Module name') }}"
  pck: PIN4
```

{% endtip %}

{% include integrations/actions.md %}

## LCN 常量

[动作](#list-of-actions)使用多个预定义常量作为参数。

### 端口

| 常量 | 值 |
| -------------- | -------------------------------------------------------------------------------------------------------------- |
| OUTPUT_PORT    | `output1`、`output2`、`output3`、`output4`                                                                     |

### 电机

电机值指定将使用哪种硬件继电器或输出配置：

|  电机   | 继电器开/关 | 继电器上/下 |
| :------: | :----------: | :-----------: |
| `motor1` |   `relay1`   |   `relay2`    |
| `motor2` |   `relay3`   |   `relay4`    |
| `motor3` |   `relay5`   |   `relay6`    |
| `motor4` |   `relay7`   |   `relay8`    |

|   电机   | 输出上 | 输出下 |
| :-------: | :-------: | :---------: |
| `outputs` | `output1` |  `output2`  |

### 变量和单位

| 常量 | 值 |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| VARIABLE     | `var1`、`var2`、`var3`、`var4`、`var5`、`var6`、`var7`、`var8`、`var9`、`var10`、`var11`、`var12`、`tvar`、`r1var`、`r2var`                                                     |
| SETPOINT     | `r1varsetpoint`、`r2varsetpoint`                                                                                                                                                |
| THRESHOLD    | `thrs1`、`thrs2`、`thrs3`、`thrs4`、`thrs5`、`thrs2_1`、`thrs2_2`、`thrs2_3`、`thrs2_4`、`thrs3_1`、`thrs3_2`、`thrs3_3`、`thrs3_4`、`thrs4_1`、`thrs4_2`、`thrs4_3`、`thrs4_4` |
| VAR_UNIT     | `native`、`°C`、`°K`、`°F`、`lux_t`、`lux_i`、`m/s`、`%`、`ppm`、`volt`、`ampere`、`degree`                                                                                     |
| TIME_UNIT    | `seconds`、`minutes`、`hours`、`days`                                                                                                                                           |

### 状态

| 常量 | 值 |
| ------------- | ---------------------------------- |
| LED_STATE     | `on`、`off`、`blink`、`flicker`    |
| KEY_STATE     | `hit`、`make`、`break`、`dontsend` |

### 按键

每当需要提供按键时，它由一个由表标识符（`a`、`b`、`c`、`d`）和相应按键编号组成的联合字符串定义。
示例：`a1`、`a5`、`d8`。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

{% include integrations/remove_device_service.md %}

{% warning %}

移除集成将删除通过 UI 面板完成的所有设备和实体配置。

{% endwarning %}

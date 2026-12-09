---
description: 如何将 BleBox 设备与 Home Assistant 集成的说明。
ha_release: '0.110'
ha_domain: blebox
---

[BleBox](https://blebox.eu/) 生产用于家庭自动化的紧凑型、低功耗、功能丰富的 Wi-Fi 设备。您可以在 [BleBox 产品页面](https://blebox.eu/en/products/) 和 [BleBox 产品目录](https://blebox.eu/en/products/katalog/) 中查看完整的产品系列。

## 使用场景

- 自动控制您的卷帘、百叶窗以及车库门或大门。例如，在日落时或风速超过设定阈值时关闭它们。
- 通过单一仪表盘管理您的灯具和调光器，并创建根据一天中的时间或人员占用情况调节亮度的自动化。
- 使用 smartMeter DIN 设备监测能耗，并将数据用于 Home Assistant 能源仪表盘。
- 使用 saunaBox 或 thermoBox 自动化您的桑拿房或供暖系统，设置目标温度，让您到家时即可使用。
- 通过 actionBox 作为桥接，从墙壁按钮和遥控器触发自动化，无需更换您现有的开关。
- 当 floodSensor 检测到水，或 airSensor 报告的空气质量降至可接受水平以下时，接收通知。

## 前提条件

在 Home Assistant 能够发现您的 BleBox 设备之前，该设备必须已连接到您的 Wi-Fi 网络。

1. 按照 [BleBox 入门指南](https://blebox.eu/start)，使用 wBox 应用将您的设备连接到 Wi-Fi 网络。
2. 连接后，Home Assistant 将自动发现该设备。

{% note %}
为获得最佳体验，请确保您的 BleBox 设备已安装最新的可用固件。
{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您的 BleBox 设备的 IP 地址或主机名，例如 `192.168.1.100` 或 `blebox-device.local`。主机名只有在您的本地网络中能够解析时才有效。您可以在路由器或 wBox 应用中找到该地址。"
Port:
  description: "用于与您的 BleBox 设备通信的端口。默认端口为 `80`。"
Username:
  description: "您的 BleBox 设备的用户名（如果您已设置访问凭据）。此项为可选。"
Password:
  description: "您的 BleBox 设备的密码（如果您已设置访问凭据）。此项为可选。"
{% endconfiguration_basic %}

## 数据更新

此集成使用本地轮询来获取 BleBox 设备的当前状态。轮询间隔取决于实体类型：

- 灯光、传感器、开关和气候实体每 5 秒轮询一次。
- 二进制传感器、按钮和卷帘每 30 秒轮询一次（Home Assistant 默认值）。

## BleBox 控制器

### rollerGate

此集成将 BleBox 设备作为卷帘（cover）实体添加到 Home Assistant。

#### 主要支持的功能

- 打开
- 关闭
- 位置
- 停止

### gateBox

此集成将 BleBox 设备作为卷帘（cover）实体添加到 Home Assistant。

#### 主要支持的功能

- 打开（触发主输出）
- 关闭（触发主输出）
- 大门状态（打开、关闭、未知）

#### 附加功能

辅助输出的呈现方式取决于您在 wBox 应用或设备网页上的配置方式：

- 如果设置为停止，则卷帘实体支持**停止**。
- 如果设置为行人门或其他功能，则会添加一个按钮实体来触发该输出。

### gateBox Pro

此集成将 BleBox 设备作为卷帘（cover）实体添加到 Home Assistant。

#### 主要支持的功能

- 打开（触发主输出）
- 关闭（触发主输出）
- 大门状态（打开、关闭、未知）

#### 附加功能

辅助输出的呈现方式取决于您在 wBox 应用或设备网页上的配置方式：

- 如果设置为停止，则卷帘实体支持**停止**。
- 如果设置为行人门或其他功能，则会添加一个按钮实体来触发该输出。

### doorBox

此集成将 BleBox 设备作为卷帘（cover）实体添加到 Home Assistant。

#### 主要支持的功能

- 打开
- 门状态（打开、关闭、未知）

### doorBox PRO

此集成将 BleBox 设备作为卷帘（cover）实体添加到 Home Assistant。

#### 主要支持的功能

- 打开
- 门状态（打开、关闭、未知）

### saunaBox

此集成将 BleBox 设备作为气候（climate）实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 设置目标温度
- 读取当前温度

### thermoBox

此集成将 BleBox 设备作为 1 个气候（climate）实体和 2 个传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 设置目标温度
- 读取当前温度

#### 附加功能

- 更改运行模式（制冷/制热）需要直接访问设备或通过 wBox 应用进行

### shutterBox

此集成将 BleBox 设备作为卷帘（cover）实体添加到 Home Assistant。

#### 主要支持的功能

- 打开
- 关闭
- 停止
- 位置
- 角度调节（90 度和 180 度模式）

### shutterBoxDC

此集成将 BleBox 设备作为卷帘（cover）实体添加到 Home Assistant。

#### 主要支持的功能

- 打开
- 关闭
- 停止
- 位置
- 角度调节

### shutterBox DIN

此集成将 BleBox 设备作为卷帘（cover）实体添加到 Home Assistant。

#### 主要支持的功能

- 打开
- 关闭
- 停止
- 位置
- 角度调节（90 度和 180 度模式）

### switchBox

此集成将 BleBox 设备作为 1 个开关（switch）实体和 3 个传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 有功功率测量
- 上一小时能耗测量
- 电压测量

### switchBox DIN

此集成将 BleBox 设备作为 1 个开关（switch）实体和 3 个传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 有功功率测量
- 上一小时能耗测量
- 电压测量

### switchBoxD

此集成将 BleBox 设备作为 2 个开关（switch）实体和 3 个传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 有功功率测量
- 上一小时能耗测量
- 电压测量

### switchBoxD DIN

此集成将 BleBox 设备作为 2 个开关（switch）实体和 3 个传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 有功功率测量
- 上一小时能耗测量
- 电压测量

### switchBoxDC

此集成将 BleBox 设备作为 1 个开关（switch）实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关

### switchBoxD DC DIN

此集成将 BleBox 设备作为 2 个开关（switch）实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关

### switchBox LIGHT

此集成将 BleBox 设备作为 1 个开关（switch）实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关

### switchBoxT PRO

此集成将 BleBox 设备作为 3 个开关（switch）实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关

### dimmerBox

此集成将 BleBox 设备作为灯光（light）实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 亮度

### wLightBox

此集成将 BleBox 设备添加到 Home Assistant，作为：

- 多个 MONO 灯光实体，
- 1 或 2 个 CCT 灯光实体，
- 1 个 RGB、RGBW 或 RGBCCT 灯光实体。

#### 主要支持的功能

- 开
- 关
- 效果
- 亮度
- 颜色（仅限 RGB、RGBW、RGBCCT 模式）
- 白色色温控制（仅限 RGBCCT 和 CCT 模式）

#### 附加功能

- 可在 wBox 应用中更改控制模式（线性/伽马校正）。
- 可在 wBox 应用中更改颜色模式（MONO/CCT）。
- 您可以创建自己的效果。效果创建器可在 wBox 应用中使用。
- 更改设置后，需要重新加载设备。

### wLightBox PRO

此集成将 BleBox 设备添加到 Home Assistant，作为：

- 多个 MONO 灯光实体，
- 1 或 2 个 CCT 灯光实体，
- 1 个 RGB、RGBW 或 RGBCCT 灯光实体。

#### 主要支持的功能

- 开
- 关
- 效果
- 亮度
- 颜色（仅限 RGB、RGBW、RGBCCT 模式）
- 白色色温控制（仅限 RGBCCT 和 CCT 模式）

#### 附加功能

- 可在 wBox 应用中更改控制模式（线性/伽马校正）。
- 可在 wBox 应用中更改颜色模式（MONO/CCT）。
- 您可以创建自己的效果。效果创建器可在 wBox 应用中使用。
- 更改设置后，需要重新加载设备。

### wLightBoxS

此集成将 BleBox 设备作为灯光（light）实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 效果
- 亮度

### dacBoxD DC

此集成将 BleBox 设备作为 2 个 MONO 灯光实体或 1 个 CCT 灯光实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 亮度/线性百分比控制（取决于设备设置）
- 白色色温控制（仅限 CCT 模式）
- 效果

#### 附加功能

- 可在 wBox 应用中更改控制模式（线性/伽马校正）。
- 可在 wBox 应用中更改颜色模式（MONO/CCT）。
- 可以创建自定义效果。效果创建器可在 wBox 应用中使用。
- 更改设置后，需要重新加载设备。

### wLightBoxS PRO

此集成将 BleBox 设备作为灯光（light）实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 效果
- 亮度

### pixelBox

此集成将 BleBox 设备作为灯光（light）实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 效果
- 亮度
- 颜色

### tempSensor

此集成将 BleBox 设备作为传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 定期读取温度

### tempSensorAC

此集成将 BleBox 设备作为传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 定期读取所有探头的温度

### tempSensor PRO

此集成将 BleBox 设备作为传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 定期读取所有探头的温度

### tempSensor DIN

此集成将 BleBox 设备作为传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 定期读取所有探头的温度

### floodSensor

此集成将 BleBox 设备作为湿度二进制传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 定期读取湿度状态，为“检测到”或“已清除”。

### humiditySensor

此集成将 BleBox 设备作为传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 定期读取湿度
- 定期读取温度

### rainSensor

此集成将 BleBox 设备作为二进制传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 定期读取降雨检测状态

### inputSensorD

此集成将 BleBox 设备作为 2 个二进制传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 定期读取 2 个输入传感器的状态

{% note %}
如果您需要即时响应（无本地轮询延迟），也可以像 [actionBox、actionBoxS 和 proxiBox](#actionbox-actionboxs-and-proxibox) 一样，使用 Webhook 和自动化来集成该设备。
{% endnote %}

### inputSensorQ

此集成将 BleBox 设备作为 4 个二进制传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 定期读取 4 个输入传感器的状态

{% note %}
如果您需要即时响应（无本地轮询延迟），也可以像 [actionBox、actionBoxS 和 proxiBox](#actionbox-actionboxs-and-proxibox) 一样，使用 Webhook 和自动化来集成该设备。
{% endnote %}

### airSensor

此集成将 BleBox 设备作为传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 定期读取：
  - pm1
  - pm2.5
  - pm10

### co2Sensor

此集成将 BleBox 设备作为 2 个传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 定期读取 CO2 浓度
- 定期读取 CO2 浓度等级描述

### windSensor PRO

此集成将 BleBox 设备作为传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 定期读取当前风速

### luxSensor

此集成将 BleBox 设备作为传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 定期读取照度（单位：lx）

### openSensor

此集成将 BleBox 设备作为 1 个传感器实体和 1 个二进制传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 定期读取打开状态（根据配置为 2 或 3 种状态）
- 定期读取打开/关闭状态（二进制传感器）

#### 附加功能

- 可在 wBox 应用中更改检测模式。
- 更改设置后，需要重新加载设备。

### tankSensor PRO

此集成将 BleBox 设备作为 3 个传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 定期读取水箱液位
- 定期读取液体高度
- 定期读取液体体积

{% note %}
根据设备配置，某些读数可能不可用。如果探头未配置，Home Assistant 会显示修复提示。详情请参阅 [tankSensor 探头未配置](#tanksensor-probe-is-not-configured)。
{% endnote %}

### energyMeter DIN

此集成将 BleBox 设备作为多个传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 定期读取能耗（有功和无功，正向和反向）
- 定期读取功率（有功、无功和视在）
- 定期读取电压、电流和频率

#### 附加功能

- 可在 wBox 应用中配置相数（1 或 3）。
- 可在 wBox 应用中启用/禁用反向电能测量。
- 更改设置后，需要重新加载设备。

### actionBox、actionBoxS 和 proxiBox
本集成不直接支持 actionBox、actionBoxS 和 proxiBox 设备。不过，可以通过 webhooks 和 wBox 手机应用，使用自动化将这些设备集成到 Home Assistant 中。

- 使用 actionBox 及其 4 个输入，您可以在 Home Assistant 中配置最多 8 个自动化（每个按钮支持短按和长按）。
- 使用各有一个输入的 actionBoxS 和 proxiBox，您可以在 Home Assistant 中配置最多 2 个自动化（短按和长按/触摸）。

使用 webhooks 将 actionBox、actionBoxS 或 proxiBox 集成到 Home Assistant 包含两个步骤：

- [在 Home Assistant 中生成兼容的 webhook](#generating-the-compatible-webhook-in-home-assistant)
- [在 wBox 应用中配置设备](#configuring-the-device-in-the-wbox-app)

#### 在 Home Assistant 中生成兼容的 webhook

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}，在右下角选择 **Create automation** 按钮。

   ![Automations page with Create automation button](/home-assistant/images/integrations/blebox/automation_create_button.png)
2. 选择 **Create new automation**。

   ![Create automation dialog](/home-assistant/images/integrations/blebox/automation_creation.png)

3. 选择 **Webhook** 作为触发器类型。记下 webhook ID，稍后会用到。

   ![New automation with webhook trigger](/home-assistant/images/integrations/blebox/webhook_trigger.png)

4. 在 webhook ID 旁边，选择 {% icon "mdi:cog" %} 齿轮图标，并确保已启用 **GET** 方法。

   ![Webhook settings with GET method enabled](/home-assistant/images/integrations/blebox/webhook_get_method.png)

5. 通过选择 webhook ID 旁边的复制图标，将 webhook URL 复制到剪贴板。保存以备后用。
6. 如有需要，添加所需的条件（**And if** 部分）和动作（**Then do** 部分）。

   ![Automation with action configured](/home-assistant/images/integrations/blebox/automation_action.png)

{% note %}
webhook ID 稍后在第二阶段会用到，需要输入到 wBox 手机应用中。您可以选择使用更方便的文本值。但请记住，这是您网络中验证 webhook 的唯一凭据。请像对待密码一样对待此 ID。
{% endnote %}

#### 在 wBox 应用中配置设备

1. 通过添加类型为 "send URL" 的动作来配置设备。

   ![wBox app Actions screen with Add action button](/home-assistant/images/integrations/blebox/wbox_add_action.jpg)

2. 输入您在生成 webhook 时复制的 webhook URL。这就是该动作的 URL 地址。

   ![wBox app steps: setting trigger, entering webhook URL, summary, and actions list](/home-assistant/images/integrations/blebox/wbox_webhook_action_steps.jpg)

{% note %}
要使此集成流程正常工作，webhook URL 的主机必须能够在设备网络中被解析并访问。如有疑问，请参阅[使用 webhook 触发器的自动化的一般文档](/home-assistant/triggers/webhook/)。
{% endnote %}

### 配有 actionBox 或 Simon GO Control 中枢的遥控器

本集成不直接支持 BleBox μWiFi 遥控器或 Simon GO Control B。您仍然可以将每个遥控器与一个中枢配对，用它们在 Home Assistant 中触发自动化。中枢接收来自遥控器的按钮按下操作，并调用 Home Assistant 中的 webhook。

您可以使用以下遥控器：

- μRemote（4 个通道，每个通道 3 个按钮 = 12 个自动化）
- sRemote（1 个通道，4 个按钮 = 4 个自动化）
- inBox（4 个通道，每个支持短按和长按 = 8 个自动化）
- Simon 24 GO、Simon 54 GO 或 Simon 55 GO 系列的 Simon GO Control B

您可以使用以下设备作为中枢：

- actionBox
- Simon 24 GO、Simon 54 GO 或 Simon 55 GO 系列的 Simon GO Control

您可以将任何这些遥控器与任何这些中枢配对，因此 BleBox 和 Simon GO 设备可以协同工作。例如，您可以将 μRemote 与 Simon GO Control 配对，或将 Simon GO Control B 与 actionBox 配对。

当您按下已配对遥控器上的按钮时，中枢的反应就像其某个输入上发生了触发器一样。例如，按下与 actionBox 配对的 μRemote 上的按钮 1，会触发该 actionBox 上配置了“输入 1 短按”触发器的所有动作。

遥控器按钮只激活您分配给它的那一个触发器。这不同于连接到中枢输入的物理按钮，后者的短按还会激活其他匹配的触发器，例如“上升沿”。因此，中枢通过遥控器可以处理比物理按钮更多的独立动作。

一个 actionBox 最多支持 20 个已配对的遥控器。它提供 4 个输入和 5 种触发器类型，因此您可以通过单个 actionBox 设置最多 20 个自动化。

集成遥控器包含三个步骤：

- [在 Home Assistant 中生成兼容的 webhook](#generating-the-compatible-webhook-in-home-assistant)
- 为中枢[在 wBox 应用中配置设备](#configuring-the-device-in-the-wbox-app)
- [在 wBox 应用中配置遥控器](#configuring-the-remote-in-the-wbox-app)

#### 在 wBox 应用中配置遥控器

1. 按照 [BleBox 手册页面](https://blebox.eu/en/manuals/)上提供的遥控器配对说明，将遥控器与中枢配对。
2. 在 wBox 应用中，前往中枢设置并选择 **Remote controls** 选项卡。

   ![wBox app Remote controls tab showing paired remote](/home-assistant/images/integrations/blebox/wbox_remote_controls.jpg)

3. 选择已配对的遥控器，然后选择 **Actions**。

   ![wBox app paired remote detail with Actions option](/home-assistant/images/integrations/blebox/wbox_remote.jpg)

4. 编辑遥控器动作：
   - 选择遥控器按钮应模拟的触发器，例如“短按”。
   - 选择遥控器按钮应模拟的中枢输入，例如输入 1。

   ![wBox app remote actions editor showing button gesture and input number](/home-assistant/images/integrations/blebox/wbox_remote_actions.jpg)

5. 配置完成后，按下遥控器上的按钮会触发中枢，中枢会调用您在[在 Home Assistant 中生成兼容的 webhook](#generating-the-compatible-webhook-in-home-assistant) 部分中设置的 webhook URL。

------

## "BleBox inside" - Simon 24 GO

Simon 24 GO 是一系列集成了 BleBox Wi-Fi 模块的墙壁开关和配件。完整产品系列可在 [Simon 24 GO 目录](https://www.kontakt-simon.com.pl/pl/Katalog/1426/)中查看。

### Simon 24 GO SHUTTER (NEZ1W.01)

本集成将 Simon 24 GO 设备（"blebox inside"）作为卷帘（cover）实体添加到 Home Assistant。

#### 主要支持的功能

- 打开
- 关闭
- 停止
- 位置
- 百叶调节（90 度和 180 度模式）

### Simon 24 GO SWITCHSHUTT

本集成将 Simon 24 GO 设备（"blebox inside"）作为开关（switch）实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关

### Simon 24 GO SWITCH (NEW1W.01)

本集成将 Simon 24 GO 设备（"blebox inside"）作为 1 个开关实体和 2 个传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 有功功率测量
- 上一小时能耗测量

### Simon 24 GO SWITCH D (NEW2W.01)

本集成将 Simon 24 GO 设备（"blebox inside"）作为 1 个开关实体和 2 个传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 有功功率测量
- 上一小时能耗测量

### Simon 24 GO SWITCH Q (NEW4W.01)

本集成将 Simon 24 GO 设备（"blebox inside"）作为开关实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关

### Simon 24 GO DIMMER 230V (NESL1W.01)

本集成将 Simon 24 GO 设备（"blebox inside"）作为灯（light）实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 亮度

### Simon 24 GO LED MONO

本集成将 Simon 24 GO 设备（"blebox inside"）作为灯实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 效果
- 亮度

### Simon 24 GO RGBW (NESRGB1W.01)

本集成将 Simon 24 GO 设备（"blebox inside"）添加到 Home Assistant，作为：

- 多个 MONO 灯实体，
- 1 或 2 个 CCT 灯实体，
- 1 个 RGB 或 RGBW 灯实体。

#### 主要支持的功能

- 开
- 关
- 效果
- 亮度
- 颜色（仅限 RGB、RGBW 模式）
- 白色色温控制（仅限 CCT 模式）

#### 附加功能

- 可在 wBox 应用中更改控制模式（线性 / 伽马校正）。
- 可在 wBox 应用中更改颜色模式（MONO/CCT）。
- 您可以创建自己的效果。效果创建器可在 wBox 应用中使用。
- 更改设置后，需要重新加载设备。

### Simon 24 GO CONTROL (NEK1W.01) 和 Simon 24 GO GROUPSHUTT

本集成不直接支持 Simon 24 GO Control 和 Simon 24 GO groupShutt 设备。不过，可以通过 webhooks 和 wBox 手机应用，使用自动化将这些设备集成到 Home Assistant 中。

- 使用 Simon 24 GO Control 及其 4 个按钮，您可以在 Home Assistant 中配置最多 8 个自动化（每个按钮支持短按和长按）。

配置包含两个步骤：

- [在 Home Assistant 中生成兼容的 webhook](#generating-the-compatible-webhook-in-home-assistant)
- [在 wBox 应用中配置设备](#configuring-the-device-in-the-wbox-app)

Simon 24 GO Control 也可以作为遥控器（如 μRemote 或 Simon GO Control B）的中枢使用。详情请参阅[配有 actionBox 或 Simon GO Control 中枢的遥控器](#remotes-with-an-actionbox-or-simon-go-control-hub)。

### Simon 24 GO CONTROL B (NENB1W.01)

本集成不直接支持 Simon 24 GO Control B 设备。您可以将其作为遥控器与 actionBox 或 Simon GO Control 中枢配对使用。详情请参阅[配有 actionBox 或 Simon GO Control 中枢的遥控器](#remotes-with-an-actionbox-or-simon-go-control-hub)。

## "BleBox inside" - Simon 54 GO

Simon 54 GO 是一系列集成了 BleBox Wi-Fi 模块的墙壁开关和配件。完整产品系列可在 [Simon 54 GO 目录](https://www.kontakt-simon.com.pl/pl/Katalog/1252/)中查看。

### Simon 54 GO SHUTTER (DEZ1W.01)

本集成将 Simon 54 GO 设备（"blebox inside"）作为卷帘（cover）实体添加到 Home Assistant。

#### 主要支持的功能

- 打开
- 关闭
- 停止
- 位置
- 百叶调节（90 度和 180 度模式）

### Simon 54 GO SWITCHSHUTT

本集成将 Simon 54 GO 设备（"blebox inside"）作为开关实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关

### Simon 54 GO SWITCH (DEW1WA.01)

本集成将 Simon 54 GO 设备（"blebox inside"）作为 1 个开关实体和 2 个传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 有功功率测量
- 上一小时能耗测量

### Simon 54 GO SWITCH D (DEW2W.01)

本集成将 Simon 54 GO 设备（"blebox inside"）作为 1 个开关实体和 2 个传感器实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 有功功率测量
- 上一小时能耗测量

### Simon 54 GO SWITCH Q (DEW4W.01)

本集成将 Simon 54 GO 设备（"blebox inside"）作为开关实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关

### Simon 54 GO DIMMER 230V (DESL1W.01)

本集成将 Simon 54 GO 设备（"blebox inside"）作为灯实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 亮度

### Simon 54 GO LED MONO (DESW1W.01)

本集成将 Simon 54 GO 设备（"blebox inside"）作为灯实体添加到 Home Assistant。

#### 主要支持的功能

- 开
- 关
- 效果
- 亮度

### Simon 54 GO RGBW (DESRGB1W.01)

本集成将 Simon 54 GO 设备（"blebox inside"）添加到 Home Assistant，作为：

- 多个 MONO 灯实体，
- 1 或 2 个 CCT 灯实体，
- 1 个 RGB 或 RGBW 灯实体。

#### 主要支持的功能

- 开
- 关
- 效果
- 亮度
- 颜色（仅限 RGB、RGBW 模式）
- 白色色温控制（仅限 CCT 模式）

#### 附加功能

- 可在 wBox 应用中更改控制模式（线性 / 伽马校正）。
- 可在 wBox 应用中更改颜色模式（MONO/CCT）。
- 您可以创建自己的效果。效果创建器可在 wBox 应用中使用。
- 更改设置后，需要重新加载设备。

### Simon 54 GO CONTROL (DEK1W.01) 和 Simon 54 GO GROUPSHUTT

本集成不直接支持 Simon 54 GO Control 和 Simon 54 GO groupShutt 设备。不过，可以通过 webhooks 和 wBox 手机应用，使用自动化将这些设备集成到 Home Assistant 中。

- 使用 Simon 54 GO Control 及其 4 个按钮，您可以在 Home Assistant 中配置最多 8 个自动化（每个按钮支持短按和长按）。

配置包含两个步骤：

- [在 Home Assistant 中生成兼容的 webhook](#generating-the-compatible-webhook-in-home-assistant)
- [在 wBox 应用中配置设备](#configuring-the-device-in-the-wbox-app)

Simon 54 GO Control 也可以作为遥控器（如 μRemote 或 Simon GO Control B）的中枢使用。详情请参阅[配有 actionBox 或 Simon GO Control 中枢的遥控器](#remotes-with-an-actionbox-or-simon-go-control-hub)。

### Simon 54 GO CONTROL B (DENB1W.01)

本集成不直接支持 Simon 54 GO Control B 设备。您可以将其作为遥控器与 actionBox 或 Simon GO Control 中枢配对使用。详情请参阅[配有 actionBox 或 Simon GO Control 中枢的遥控器](#remotes-with-an-actionbox-or-simon-go-control-hub)。

## "BleBox inside" - Simon 55 GO

Simon 55 GO 是一系列集成了 BleBox Wi-Fi 模块的墙壁开关和配件。完整产品系列可在 [Simon 55 GO 目录](https://www.kontakt-simon.com.pl/pl/Katalog/1257/)中查看。

### Simon 55 GO SHUTTER (TEZ1W.01)

本集成将 Simon 55 GO 设备（"blebox inside"）作为卷帘（cover）实体添加到 Home Assistant。

#### 主要支持的功能

- 打开
- 关闭
- 停止
- 位置
- 百叶调节（90 度和 180 度模式）

### Simon 55 GO SOCKET (TEGZ1W.02)
本集成将 Simon 55 GO 设备（"blebox inside"）作为一个开关实体和 3 个传感器实体添加到 Home Assistant。

#### 支持的主要功能

- 开
- 关
- 有功功率测量
- 上一小时能耗测量
- 电压测量

### Simon 55 GO SWITCHSHUTT

本集成将 Simon 55 GO 设备（"blebox inside"）作为一个开关实体添加到 Home Assistant。

#### 支持的主要功能

- 开
- 关

### Simon 55 GO SWITCH (TEW1W.01)

本集成将 Simon 55 GO 设备（"blebox inside"）作为一个开关实体和 2 个传感器实体添加到 Home Assistant。

#### 支持的主要功能

- 开
- 关
- 有功功率测量
- 上一小时能耗测量

### Simon 55 GO SWITCH D (TEW2W.01)

本集成将 Simon 55 GO 设备（"blebox inside"）作为一个开关实体和 2 个传感器实体添加到 Home Assistant。

#### 支持的主要功能

- 开
- 关
- 有功功率测量
- 上一小时能耗测量

### Simon 55 GO SWITCH Q (TEW4W.01)

本集成将 Simon 55 GO 设备（"blebox inside"）作为一个开关实体添加到 Home Assistant。

#### 支持的主要功能

- 开
- 关

### Simon 55 GO DIMMER 230V (TESL1W.01)

本集成将 Simon 55 GO 设备（"blebox inside"）作为一个灯光实体添加到 Home Assistant。

#### 支持的主要功能

- 开
- 关
- 亮度

### Simon 55 GO LED MONO (TESW1W.01)

本集成将 Simon 55 GO 设备（"blebox inside"）作为一个灯光实体添加到 Home Assistant。

#### 支持的主要功能

- 开
- 关
- 效果
- 亮度

### Simon 55 GO RGBW (TESRGB1W.01)

本集成将 Simon 55 GO 设备（"blebox inside"）添加到 Home Assistant，作为：

- 多个 MONO 灯光实体，
- 1 或 2 个 CCT 灯光实体，
- 1 个 RGB 或 RGBW 灯光实体。

#### 支持的主要功能

- 开
- 关
- 效果
- 亮度
- 颜色（仅 RGB、RGBW 模式）
- 白色色温控制（仅 CCT 模式）

#### 附加功能

- 可在 wBox 应用中更改控制模式（线性 / 伽马校正）。
- 可在 wBox 应用中更改颜色模式（MONO/CCT）。
- 您可以创建自己的效果。效果创建器可在 wBox 应用中使用。
- 设置更改后，需要重新加载设备。

### Simon 55 GO THERMO (TETD2W.01)

本集成将 Simon 55 GO 设备（"blebox inside"）作为一个气候实体和 2 个传感器实体添加到 Home Assistant。

#### 支持的主要功能

- 开
- 关
- 设置目标温度
- 读取当前温度

### Simon 55 GO CONTROL (TEK1W.01) 和 Simon 55 GO GROUPSHUTT

本集成不直接支持 Simon 55 GO Control 和 Simon 55 GO groupShutt 设备。不过，可以通过 wBox 移动应用使用基于 webhook 的自动化（automation）来将这些设备集成到 Home Assistant。

- 使用 Simon 55 GO Control 及其 4 个按钮，您可以在 Home Assistant 中配置最多 8 个自动化（每个按钮支持短按和长按）。

配置分为两个步骤：

- [在 Home Assistant 中生成兼容的 webhook](#generating-the-compatible-webhook-in-home-assistant)
- [在 wBox 应用中配置设备](#configuring-the-device-in-the-wbox-app)

Simon 55 GO Control 还可以作为遥控器的集线器（hub）使用，例如 μRemote 或 Simon GO Control B。
详情请参阅[带 actionBox 或 Simon GO Control 集线器的遥控器](#remotes-with-an-actionbox-or-simon-go-control-hub)。

### Simon 55 GO CONTROL B (TENB1W.01)

本集成不直接支持 Simon 55 GO Control B 设备。
您可以将其作为遥控器与 actionBox 或 Simon GO Control 集线器配对使用。
详情请参阅[带 actionBox 或 Simon GO Control 集线器的遥控器](#remotes-with-an-actionbox-or-simon-go-control-hub)。

## "BleBox inside" - 其他制造商

以下设备使用由其他制造商嵌入的 BleBox Wi-Fi 模块。每款设备均以自己的品牌销售。

### FAKRO FTP-V/FTU-V WiFi

本集成将 Fakro 设备（"blebox inside"）作为一个卷帘（cover）实体添加到 Home Assistant。

#### 支持的主要功能

- 打开
- 关闭
- 位置

### FAKRO ARF/ARP WiFi

本集成将 Fakro 设备（"blebox inside"）作为一个卷帘实体添加到 Home Assistant。

#### 支持的主要功能

- 打开
- 关闭
- 位置

### FAKRO ARZ/AMZ/VMZ WiFi

本集成将 Fakro 设备（"blebox inside"）作为一个卷帘实体添加到 Home Assistant。

#### 支持的主要功能

- 打开
- 关闭
- 位置

### SABAJ TV K-SMRT-4 - WIFI RJ-45

本集成将 SABAJ 设备（"blebox inside"）作为一个按钮实体添加到 Home Assistant。

#### 支持的主要功能

- 打开
- 关闭
- 向上
- 向下
- 收藏（Fav）

### Wiśniowski RiCo

本集成将 Wiśniowski 设备（"blebox inside"）作为一个卷帘实体添加到 Home Assistant。

- 打开（触发主输出）
- 关闭（触发主输出）
- 停止（触发次输出）
- 门状态（打开、关闭、未知）- 仅 Pro 版本

#### 附加功能

- "停止"需要将设备的次触发设置为停止（通过网站或手机应用）

### Polfendo smartGateControl

本集成将 Polfendo 设备（"blebox inside"）作为一个卷帘实体添加到 Home Assistant。

#### 支持的主要功能

- 打开
- 关闭
- 位置
- 停止

### Plast-met SMART LIGHT BOSSPIO

本集成将 Plast-met 设备（"blebox inside"）作为一个灯光实体添加到 Home Assistant。

#### 支持的主要功能

- 开
- 关
- 效果
- 亮度

### Plast-met SMART LIGHT SIMPIO

本集成将 Plast-met 设备（"blebox inside"）作为一个灯光实体添加到 Home Assistant。

#### 支持的主要功能

- 开
- 关
- 效果
- 亮度

### Tedee relay module

本集成将 Tedee 设备（"blebox inside"）作为一个卷帘实体添加到 Home Assistant。

#### 支持的主要功能

- 打开
- 门状态（打开、关闭、未知）

### DARCO ERO-32WS-0

本集成将 DARCO 设备（"blebox inside"）作为一个灯光实体添加到 Home Assistant。

#### 支持的主要功能

- 开
- 关
- 效果
- 亮度

### SELT pergola DC

本集成将 SELT 设备（"blebox inside"）作为一个卷帘实体添加到 Home Assistant。

#### 支持的主要功能

- 打开
- 关闭
- 位置
- 倾斜角度调节

### SELT smartScreen

本集成将 SELT 设备（"blebox inside"）作为一个卷帘实体添加到 Home Assistant。

#### 支持的主要功能

- 打开
- 关闭
- 位置
- 倾斜角度调节

### Wikęd doorUnit

本集成将 Wikęd 设备（"blebox inside"）作为一个卷帘实体添加到 Home Assistant。

#### 支持的主要功能

- 打开
- 门状态（打开、关闭、未知）

### Pstryk smartEnergyMeter

本集成将 Pstryk 设备（"blebox inside"）作为多个传感器实体添加到 Home Assistant。

#### 支持的主要功能

- 周期性读取能耗（有功和无功，正向和反向）
- 周期性读取功率（有功、无功和视在）
- 周期性读取电压、电流和频率

#### 附加功能

- 可在 wBox 应用中配置相数（1 或 3）。
- 可在 wBox 应用中启用/禁用反向电能测量。
- 设置更改后，需要重新加载设备。

### Drutex SmartWindow

本集成将 Drutex 设备（"blebox inside"）作为一个传感器实体和一个二进制传感器实体添加到 Home Assistant。

#### 支持的主要功能

- 周期性读取打开状态（根据配置为 2 到 5 种状态）
- 周期性读取打开/关闭状态（二进制传感器）

#### 附加功能

- 可在 wBox 应用中更改检测模式。
- 更改设置后，需要重新加载设备。

## 示例

### 日落时关闭卷帘

天黑后卷帘保持打开会影响您的隐私和家居安全。您可以使用此蓝图（blueprint）在每天日落时自动关闭您的 shutterBox 百叶窗。

{% blueprint_example blueprint="blebox/close_shutters_at_sunset.yaml" %}

### 离家时关闭大门

匆忙出门时很容易忘记关闭大门。您可以使用此蓝图在最后一个人离开家时自动关闭您的 gateBox 或 rollerGate。

{% blueprint_example blueprint="blebox/close_gate_on_leave.yaml" %}

### 风速过高时关闭卷帘

强风可能会损坏留在室外打开的百叶窗和遮阳篷。您可以使用此蓝图在 windSensor PRO 检测到风速超过安全阈值时自动关闭您的卷帘。

{% blueprint_example blueprint="blebox/close_covers_on_high_wind.yaml" %}

## 故障排除

### 设备未被自动发现

#### 症状

设备连接到网络后未出现在 Home Assistant 中。

#### 描述

Home Assistant 只能发现位于同一网段的 BleBox 设备。

#### 解决方法

1. 使用 wBox 应用确认设备已连接到您的 Wi-Fi 网络。
2. 确认设备与您的 Home Assistant 实例位于同一网段。如果设备位于不同的子网，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **Add integration**，搜索 **BleBox**，并输入设备的 IP 地址来手动添加。
3. 如果设备位于同一网段但仍未被发现，请重启 Home Assistant。

### 集成显示为不可用

#### 症状

之前正常工作的设备在 Home Assistant 中显示为不可用。

#### 描述

设备的 IP 地址可能因 DHCP 租约续期而发生了变化。

#### 解决方法

1. 在路由器的 DHCP 客户端列表或 wBox 应用中查看设备当前的 IP 地址。
2. 为防止再次发生，请在路由器设置中为设备分配静态 IP 地址或 DHCP 保留地址。
3. 如果 IP 地址已更改，请删除现有的集成条目，并使用新的 IP 地址重新添加。

### tankSensor 探头未配置

#### 症状

一个 tankSensor 实体显示为不可用，并且 {% my repairs title="**Settings** > **System** > **Repairs**" %} 中出现名为 **_Device_: _Sensor_ probe not configured** 的修复项。

#### 描述

设备报告该传感器的探头未配置，因此无法提供读数。Home Assistant 会为每个受影响的传感器生成一个修复项。

#### 解决方法

1. 打开 wBox 应用并进入您的 tankSensor 设置。
2. 配置探头。

探头配置完成后，传感器将重新开始报告读数，修复项会自动消失。您无需在 Home Assistant 中进行任何更改。

## 已知限制

- 某些设备设置只能通过 wBox 应用更改。更改这些设置后，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择相应设备并选择 **Reload** 来重新加载受影响的设备。
- 某些设备不能直接作为 Home Assistant 实体支持，可以改用 [webhook 自动化](#generating-the-compatible-webhook-in-home-assistant)进行集成。

## 移除集成

此集成遵循标准的集成移除流程。在 Home Assistant 或您的 BleBox 设备上无需执行任何额外步骤。

{% include integrations/remove_device_service.md %}

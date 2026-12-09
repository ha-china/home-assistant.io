---
description: 在 Home Assistant 中设置 Broadlink 的说明。
ha_release: 0.35
ha_domain: broadlink
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Broadlink** {% term integration %} 集成允许您控制和监测 Broadlink 万能遥控器、智能插座、插线板、开关和传感器。

需要使用制造商的应用程序将新设备连接到网络。

支持以下设备：

- 温控器：`Hysen HY02B05H` 和 `Floureon HY03WE`
- 插线板：`MP1-1K3S2U` 和 `MP1-1K4S`
- 传感器：`e-Sensor`
- 智能插座：`SP mini`、`SP mini+`、`SP mini 3`、`SP1`、`SP2`、`SP2-CL`、`SP2-UK/BR/IN`、`SP3`、`SP3-EU`、`SP3S-EU`、`SP3S-US`、`SP4L-EU`、`SP4M-US`、`WS2-W10` 和 `WS2-W16`
- 万能遥控器：`RM mini`、`RM mini 3`、`RM pro`、`RM pro+`、`RM plus`、`RM4 mini`、`RM4 pro`、`RM4C mini`、`RM4C pro`、`RM4 TV mate` 和 `RM5 plus`
- Wi-Fi 控制开关：`BG1`、`SC1`
- 智能灯泡：`LB1`、`LB2`

{% include integrations/config_flow.md %}

## 实体和子域

除了自定义红外/射频开关外，无需再设置平台。设备配置完成后，所有实体都会自动创建。

{% term entities %} 默认与设备同名。要更改名称、图标或实体 ID，请在前端选择该实体，然后选择右上角的设置图标。如果您认为该实体没有用处，也可以在那里将其禁用。完成后，别忘了选择 **更新** 以保存更改。

{% term entities %} 分为以下子域：

- [二进制传感器](#binary-sensor)
- [气候](#climate)
- [红外](#infrared)
- [数字](#number)
- [射频](#radio-frequency)
- [遥控器](#remote)
- [选择](#select)
- [传感器](#sensor)
- [开关](#switch)
- [灯](#light)
- [时间](#time)

## 二进制传感器

`binary_sensor` {% term entity %} 显示 Broadlink 温控器加热输出的状态。当加热输出开启时，该实体为开启状态。当您配置温控器时，Home Assistant 会自动创建此实体。

## 气候

`climate` 实体允许您监测和控制 Broadlink 温控器。温控器的最小和最大设定点决定了目标温度的范围。请参阅[数字](#number)。

## 红外

`infrared` {% term entities %} 允许其他集成通过您的 Broadlink 万能遥控器发送红外命令。当您配置具有红外功能的设备（`RM mini`、`RM mini 3`、`RM pro`、`RM pro+`、`RM plus`、`RM4 mini`、`RM4 pro`、`RM4C mini`、`RM4C pro`、`RM4 TV mate` 和 `RM5 plus`）时，它们会自动创建。

`infrared` 实体是 `remote` 实体的补充。两者都会为具备红外功能的设备创建。更多信息请参阅[红外集成](/home-assistant/integrations/infrared/)。
下文描述的现有 `remote.learn_command` 和 `remote.send_command` 动作不受影响，仍可用于处理已学习的红外码。

## 数字

`number` {% term entities %} 用于设置 Broadlink 温控器的设定点限制：

- **最小设定点**：您可以在温控器上设置的最高目标温度中的最低值。
- **最大设定点**：您可以在温控器上设置的最高目标温度。

您可以将每个限制设置为 5 °C 到 99 °C，步长为 1 °C。最小设定点不得高于最大设定点。当您配置温控器时，Home Assistant 会自动创建这些实体。

## 射频

`radio_frequency` {% term entity %} 允许其他集成通过您的 Broadlink 设备发送射频命令。对于包含射频发射器的设备，它会自动创建：`RM pro`、`RM pro+`、`RM plus`、`RM4 pro` 和 `RM4C pro`。

可用的发送频率取决于型号：

- `RM4 pro` 和 `RM4C pro`：305 至 335 MHz 和 431 至 438 MHz。设备会以命令所要求的确切频率发送。
- `RM pro`、`RM pro+` 和 `RM plus`：314.95 至 315.25 MHz 和 433.05 至 434.79 MHz。命令选择频段，设备在该频段内以其自身的频率发送。

`RM4 pro` 的频率范围是在一台 `RM4 pro` 上测得的。它们是设备可以调谐到的频率，而不是在任何地方都允许使用的频率。您可以在哪些频率上发射取决于您所在地区的规定，遵守这些规定由您自行负责。

此实体旨在供控制射频设备的设备专用集成使用，例如抽油烟机、车库门或智能窗帘。当您设置此类集成时，可以选择您的 Broadlink 射频实体作为发射器。更多信息请参阅[射频](/home-assistant/integrations/radio_frequency/)集成。

下文描述的现有 `remote.learn_command` 和 `remote.send_command` 动作不受影响，仍可用于处理已学习的射频码。

## 遥控器

`remote` {% term entities %} 允许您使用万能遥控器学习和发送码。当您配置具有红外/射频功能的设备时，它们会自动创建。

### 学习命令

使用 `remote.learn_command` 学习红外和射频码。这些码按设备分组，并作为命令存储在[存储文件夹](#learned-codes-storage-location)中。之后可以使用 `remote.send_command` 动作发送它们。您可以在 {% my tools_actions title="**工具** > **动作**" %} 中学习、发送和删除命令码。

| 数据属性 | 可选 | 描述 |
| ---------------------- | -------- | ------------------------------------- |
| `entity_id`            | 否       | 遥控器的 ID。                     |
| `device`               | 否       | 要控制的设备的名称。  |
| `command`              | 否       | 要学习的命令的名称。  |
| `command_type`         | 是      | 命令类型。`ir`（默认）或 `rf`。 |
| `alternative`          | 是      | 切换命令指示器。             |

#### 学习红外码

要学习红外码，请使用设备名称和要学习的命令调用 `remote.learn_command`：

```yaml
# Example configuration.yaml entry
script:
  learn_tv_power:
    sequence:
      - action: remote.learn_command
        target:
          entity_id: remote.bedroom
        data:
          device: television
          command: power
```

当 LED 闪烁时，将遥控器对准 Broadlink 设备并按下您要学习的按钮。

之后，您可以使用相同的数据调用 `remote.send_command` 来发送该码。您也可以在存储文件夹中访问该码，以构建自定义红外/射频开关，或使用 `b64:` 前缀发送它。

#### 学习射频码

学习射频码分两步进行。首先使用 `command_type: rf` 选项调用 `remote.learn_command`：

```yaml
# Example configuration.yaml entry
script:
  learn_car_unlock:
    sequence:
      - action: remote.learn_command
        target:
          entity_id: remote.garage
        data:
          device: car
          command: unlock
          command_type: rf
```

当 LED 第一次闪烁时，按住按钮以扫频。然后等待 LED 再次闪烁，并第二次按下按钮以捕获码。

这些码的存储方式与红外码相同。发送它们时无需指定 `command_type`，因为此信息存储在码的第一个字节中。

_提示：_ 使用该动作后，点击侧边栏中的通知，并按照说明操作，以确保您在正确的时机按下按钮。

#### 学习命令序列

为了简化学习过程，您可以提供一组要按顺序学习的命令列表：

```yaml
# Example configuration.yaml entry
script:
  learn_tv_commands:
    sequence:
      - action: remote.learn_command
        target:
          entity_id: remote.bedroom
        data:
          device: television
          command:
            - turn on
            - turn off
            - volume up
            - volume down
```

使用此动作后，系统会提示您按照提供的顺序按下按钮。查看通知以掌握进度，并确保您在正确的时机按下正确的按钮。

#### 学习替代码

某些协议需要一个切换位来区分一次按钮按下与另一次。在这种情况下，学习替代码将显著提高设备的响应率。

当一个按钮用于多种用途时，切换位很常见，例如电源按钮可以打开和关闭电视，音量按钮可以通过短按或长按使用。

如果该码有时有效，有时无效，您可以尝试使用 `alternative: true` 选项重新学习它：

```yaml
# Example configuration.yaml entry
script:
  learn_tv_power_button:
    sequence:
      - action: remote.learn_command
        target:
          entity_id: remote.bedroom
        data:
          device: television
          command: power
          alternative: true
```

当 LED 第一次闪烁时，按下您要学习的按钮。然后等待 LED 再次闪烁，并按下同一个按钮。这样，将为同一个命令学习两个不同的码，它们将在每次调用时交替发送。

#### 已学习码的存储位置

已学习的码存储在 `/config/.storage/` 中一个名为 `broadlink_remote_MACADDRESS_codes` 的 JSON 文件中。您可以使用文本编辑器打开此文件并复制这些码，以设置[自定义红外/射频开关](#setting-up-custom-irrf-switches)或将其作为 [base64 码](#sending-a-base64-code)发送。

要使用 File Editor {% term app %} 查看已学习的码：

{% caution %}
`.storage` 文件夹中的文件_绝不应手动编辑_。
{% endcaution %}

1. 前往 {% my supervisor_addon title="**设置** > **附加组件** > **File editor**" addon="core_configurator" %}。
2. 选择 **配置**。
3. 从忽略模式中移除 `.storage`。
4. 选择 **保存**。
5. 重启 Home Assistant。
6. 打开 File Editor 附加组件。
7. 在左上角，选择 **浏览文件系统**。
8. 打开 `.storage/broadlink_remote_MACADDRESS_codes`，其中 `MACADDRESS` 是您遥控器的 MAC 地址，例如 `112233ab44cd`。

### 发送命令

使用 `remote.learn_command` 动作学习红外和射频码后，您可以使用 `remote.send_command` 发送它们。您也可以使用此动作发送从其他地方获取的 base64 码。

| 数据属性 | 可选 | 描述                                                            |
| ---------------------- | -------- | ---------------------------------------------------------------------- |
| `entity_id`            | 否       | 遥控器的 ID。                                                      |
| `command`              | 否       | 要发送的命令的名称，或带有 `b64:` 前缀的 base64 码。 |
| `device`               | 是      | 要控制的设备的名称（base64 码可选）。       |
| `num_repeats`          | 是      | 重复命令的次数。                                |
| `delay_secs`           | 是      | 两次发送之间的间隔（秒）。                      |

#### 发送命令

要发送您已学习的命令，请使用设备名称和要发送的命令调用 `remote.send_command`：

```yaml
# Example configuration.yaml entry
script:
  tv_power:
    sequence:
      - action: remote.send_command
        target:
          entity_id: remote.bedroom
        data:
          device: television
          command: power
```

#### 重复发送命令

使用 `num_repeats:` 多次发送同一个命令：

```yaml
# Example configuration.yaml entry
script:
  turn_up_tv_volume_20:
    sequence:
      - action: remote.send_command
        target:
          entity_id: remote.bedroom
        data:
          device: television
          command: volume up
          num_repeats: 20
```

#### 发送命令序列

您可以提供一组要按顺序发送的命令列表：

```yaml
# Example configuration.yaml entry
script:
  turn_on_ac:
    sequence:
      - action: remote.send_command
        target:
          entity_id: remote.bedroom
        data:
          device: air conditioner
          command:
            - turn on
            - turn off display
```

#### 发送 base64 码

有时您可能想发送从其他地方获取的 base64 码。为此请使用 `b64:` 前缀：

```yaml
# Example configuration.yaml entry
script:
  turn_on_tv:
    sequence:
      - action: remote.send_command
        target:
          entity_id: remote.bedroom
        data:
          command: b64:JgAcAB0dHB44HhweGx4cHR06HB0cHhwdHB8bHhwADQUAAAAAAAAAAAAAAAA=
```

#### 发送 base64 码序列

您可以像发送普通命令一样发送 base64 码序列：

```yaml
# Example configuration.yaml entry
script:
  turn_on_ac:
    sequence:
      - action: remote.send_command
        target:
          entity_id: remote.bedroom
        data:
          command:
            - b64:JgAcAB0dHB44HhweGx4cHR06HB0cHhwdHB8bHhwADQUAAAAAAAAAAAAAAAA=
            - b64:JgAaABweOR4bHhwdHB4dHRw6HhsdHR0dOTocAA0FAAAAAAAAAAAAAAAAAAA=
```

#### 混合命令和 base64 码

您可以混合使用命令和 base64 码：

```yaml
# Example configuration.yaml entry
script:
  turn_on_ac:
    sequence:
      - action: remote.send_command
        target:
          entity_id: remote.bedroom
        data:
          device: television
          command:
            - turn on
            - b64:JgAaABweOR4bHhwdHB4dHRw6HhsdHR0dOTocAA0FAAAAAAAAAAAAAAAAAAA=
```

### 删除命令

您可以使用 `remote.delete_command` 删除使用 `remote.learn_command` 动作学习的命令。

| 数据属性 | 可选 | 描述                          |
| ---------------------- | -------- | ------------------------------------ |
| `entity_id`            | 否       | 遥控器的 ID。                    |
| `device`               | 否       | 设备的名称。                  |
| `command`              | 否       | 要删除的命令的名称。 |

#### 删除命令

要删除命令，请使用设备名称和要删除的命令调用 `remote.delete_command`：

```yaml
# Example configuration.yaml entry
script:
  delete_tv_power:
    sequence:
      - action: remote.delete_command
        target:
          entity_id: remote.bedroom
        data:
          device: television
          command: power
```

#### 删除多个命令

您可以提供一组要删除的命令列表：

```yaml
# Example configuration.yaml entry
script:
  delete_tv_commands:
    sequence:
      - action: remote.delete_command
        target:
          entity_id: remote.bedroom
        data:
          device: television
          command:
            - power
            - source
            - menu
```

## 选择

`select` {% term entities %} 允许您控制 Broadlink 设备的星期。当您配置受支持的设备时，这些实体会自动创建。

## 传感器

`sensor` {% term entities %} 允许您监测 Broadlink 传感器。当您配置带有传感器的设备时，这些实体会自动创建。

## 灯

`light` {% term entities %} 允许您控制 Broadlink 灯。您可以打开和关闭它们、更改亮度、调整颜色或设置色温。当您配置带有灯的设备时，这些实体会自动创建。

## 时间

`time` {% term entities %} 允许您控制 Broadlink 设备的时间。当您配置受支持的设备时，这些实体会自动创建。

## 开关

`switch` {% term entities %} 允许您控制和监测 Broadlink 智能插座、插线板和开关。您可以打开和关闭它们，并且在可用时可以监测它们的状态和功耗。当您配置带有开关的设备时，这些实体会自动创建。

您还可以定义自定义红外/射频开关，通过万能遥控器设备进行控制。

### 设置自定义红外/射频开关

第一步是通过配置流程正常配置设备。然后将以下行添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
switch:
  - platform: broadlink
    mac: MAC_ADDRESS
    switches:
      - name: Philips TV
        command_on: JgAcAB0dHB44HhweGx4cHR06HB0cHhwdHB8bHhwADQUAAAAAAAAAAAAAAAA=
        command_off: JgAaABweOR4bHhwdHB4dHRw6HhsdHR0dOTocAA0FAAAAAAAAAAAAAAAAAAA=
```

上面的示例创建了 `switch.philips_tv`，它使用所提供 MAC 地址的万能遥控器发送红外/射频码。

{% configuration %}
mac:
  description: 万能遥控器的 MAC 地址。
  required: true
  type: string
switches:
  description: 包含所有自定义开关的列表。
  required: true
  type: list
  keys:
    name:
      description: 开关的名称。
      required: true
      type: string
    command_on:
      description: 作为“打开”命令发送的 base64 码。
      required: false
      type: string
    command_off:
      description: 作为“关闭”命令发送的 base64 码。
      required: false
      type: string
{% endconfiguration %}

您可以为同一个遥控器配置多个开关：

```yaml
# Example configuration.yaml entry
switch:
  - platform: broadlink
    mac: MAC_ADDRESS
    switches:
      - name: Philips TV
        command_on: JgAcAB0dHB44HhweGx4cHR06HB0cHhwdHB8bHhwADQUAAAAAAAAAAAAAAAA=
        command_off: JgAaABweOR4bHhwdHB4dHRw6HhsdHR0dOTocAA0FAAAAAAAAAAAAAAAAAAA=
      - name: LG TV
        command_on: JgBYAAABIJISExETETcSEhISEhQQFBETETcROBESEjcRNhM1EjcTNRMTERISNxEUERMSExE2EjYSNhM2EhIROBE3ETcREhITEgAFGwABH0oSAAwzAAEfShEADQU=
        command_off: JgBYAAABIJISExETETcSEhISEhQQFBETETcROBESEjcRNhM1EjcTNRMTERISNxEUERMSExE2EjYSNhM2EhIROBE3ETcREhITEgAFGwABH0oSAAwzAAEfShEADQU=
```

上面的示例创建了 `switch.philips_tv` 和 `switch.lg_tv`，它们关联到同一个万能遥控器。

__重要提示__：请始终为您的开关使用唯一的名称。一个好的做法是在名称前加上设备所在的区域，例如，卧室电视。

## 故障排除
### 设备已锁定

如果您在日志中看到错误 `<device name> is locked`，说明该设备已启用锁定设置。当设备被锁定时，集成无法与其通信，将无法加载，因此错误中提到的**配置**按钮不可用。

要解决此问题，请在移动设备上使用 Broadlink 应用解锁设备：

1. 打开 Broadlink 应用并选择该设备。
2. 进入设备设置。
3. 禁用锁定。
4. 在 Home Assistant 中，前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **Broadlink**，然后选择**重新加载**。

## 管理遥控器代码
### 使用 e-Control 遥控器

如果您已经在 e-Control 应用中学习过遥控器，可以使用此方法将它们“复制”到 Home Assistant。

首先在 e-Control 中获取或学习您想添加到 Home Assistant 的所有遥控器。

1. 下载

    从[这里](https://github.com/clach04/Broadlink-e-control-db-dump)获取脚本。

2. 从应用中导出数据

    在移动设备上打开 e-Control 应用。在左侧菜单中选择“Share”，然后选择“Share to other phones in WLAN”。它将生成脚本所需的文件。

3. 从 Android 设备获取数据

    将您的 Android 设备连接到电脑，浏览 SD 卡/外部存储文件夹 "/broadlink/newremote/SharedData/"。您需要获取以下文件并将它们放在与此脚本相同的文件夹中：

    jsonSubIr
    jsonButton
    jsonIrCode

4. 安装依赖

    运行 `pip install simplejson`。您必须在运行脚本所用的同一 Python 版本中安装 `simplejson`。您可以通过再次尝试安装并确认看到 "Requirement already satisfied" 来确保当前版本已安装。

5. 从设备获取数据

    进入您下载的文件夹并运行 `python getBroadlinkSharedData.py`。按照屏幕上的步骤操作。注意：这些脚本仅在 Python 2.7 上测试过。

6. 安装 python-broadlink 库：

    ```bash
    git clone https://github.com/mjg59/python-broadlink.git
    cd python-broadlink
    sudo python setup.py install
    ```

7. 测试代码
    使用您已下载的 `sendcode` 脚本来测试从设备获取的代码。
    您需要用您的 RM Pro IP 地址和 MAC 地址以及 HEX 格式的代码编辑该脚本。
    运行脚本时，收到消息即表示代码有效。
    Code sent...
    并非每个代码都有效。

8. 将 HEX 代码转换为 base64。
    使用[这个](https://tomeko.net/online_tools/hex_to_base64.php?lang=en1)工具将十六进制代码转换为 base64，以便在 Home Assistant 中使用。

### 使用 iOS 和 Windows 获取代码

1. 使用 e-Control 应用从您所有合适的遥控器中学习代码。根据遥控器的情况，尽量为按钮和/或遥控器添加有用的名称。这样您只需运行一次此过程，并有助于快速将它们导入 Home Assistant。通过点击汉堡菜单图标导出应用中的文件，选择 `share and select`，然后选择 `Share to other phones on WLAN`。

2. 安装依赖

   - 在您的 Windows 电脑上下载并安装 Python 2.7。
   - 运行 `pip install simplejson`。您必须在运行脚本所用的同一 Python 版本中安装 `simplejson`。您可以通过再次尝试安装并确认看到 "Requirement already satisfied" 来确保当前版本已安装。
   - 下载并安装 [iBackup Viewer](https://www.imactools.com/iphonebackupviewer/)。
   - 从 GitHub 下载[这些](https://github.com/NightRang3r/Broadlink-e-control-db-dump)文件。确保将它们放在 Windows 的 \Python27 路径下。确保下载的 getBroadlinkSharedData.py 位于此目录中。

3. 将您的 iPhone 连接到 Windows 电脑，打开 iTunes 并为您的设备创建一个非加密备份。

4. 打开 iBackup Viewer，然后选择您创建的 iOS 备份。导航到 App 图标，然后滚动直到找到 e-control.app，选择它。选择并提取 jsonButton、jsonIrCode 和 jsonSublr 文件；它们位于 Documents/SharedData 部分。将这些文件放在与 getBroadlinkSharedData.py 相同的位置。

5. 现在打开命令提示符并导航到上述文件所在的目录，例如 `C:\Python27`。然后运行命令 `python getBroadlinkSharedData.py`，您应该会看到类似以下内容：

    ```bash
    C:\Python27>python getBroadlinkSharedData.py
    ID: 1 | Name: TV
    ID: 2 | Name: Upstairs
    ID: 3 | Name: Sort in order
    ID: 4 | Name: Soundbar
    ID: 5 | Name: TV
    ID: 6 | Name: Xbox One
    ID: 7 | Name: User-Defined Aircon
    ID: 8 | Name: Sort in order
    ID: 9 | Name: User-Defined Aircon
    ID: 10 | Name: Kids Fan
    ID: 11 | Name: Downstairs
    ID: 12 | Name: Ceiling Fan
    ID: 13 | Name: Samsung TV
    ID: 14 | Name: Xbox One
    ID: 15 | Name: SONY SoundBar
    ID: 16 | Name: Fire TV
    ID: 17 | Name: New RF Remote
    ```

   选择您想要提取的遥控器 ID：

    ```bash
    Select accessory ID: 5
    [+] You selected:  TV
    [+] Dumping codes to TV.txt
    ```

6. 现在在同一目录中应该有一个以您选择的遥控器命名的文件，扩展名为 `.txt`。打开它，其中包含 Home Assistant 所需的 Base64 代码。为确保这些代码正常工作，您可能需要在 {% term "`configuration.yaml`" %} 文件（或您放置开关的任何位置）中的代码末尾添加 `==`。

### 使用 Broadlink Manager 在 Windows 上获取代码

1. 从此 SourceForge 链接[这里](https://sourceforge.net/projects/broadlink-manager/)安装 Broadlink Manager。
2. 打开应用程序并点击“scan”以激活您的 Broadlink 设备。
3. 点击“Learn New Command”并按照屏幕上的说明操作。
4. “OnRawData Base64”就是要在 Home Assistant 中使用的值。

### 使用 Node-RED 获取代码

1. 在 Node-RED 中安装 Broadlink Control 调色板（点击右上角的汉堡菜单 > Settings > Palette > Install，然后输入 Broadlink。点击 node-red-contrib-broadlink-control 上的 install）。
2. 安装完成后，验证节点菜单中是否出现了名为 broadlink 的新调色板。
3. 将 RM 节点拖到一个空白流程中，双击以配置该节点。

   ```bash
   a. give your RM device a name for easy identification
   b. click on the pencil to edit the device information
   c. enter the MAC address of the Broadlink RM PRO or RM Mini
   d. enter the IP address of the Broadlink RM PRO or RM mini
   e. leave the Catalog field empty.
   ```

4. 点击 Update，设备字段应显示新添加设备的 MAC 地址。如果没有，请手动选择它。
5. 在 Action 字段中，选择 Learn，然后点击 Done。
6. 将一个 Inject 节点拖到 RM 节点的左侧并将它们连接起来。Inject 的类型无关紧要，保持默认设置即可。
7. 将一个 Template 节点拖到流程中 RM 节点的右侧，并将其连接到 RM 节点。
8. 双击 Template 节点进行编辑，选择：


   ```bash
   Property: msg.payload
   Format: Mustache template
   Template field: enter '{{payload.data}}'.
   Output as: Plain text
   ```


9. 将一个 Debug 节点拖到 Template 节点的右侧并将它们连接起来。
10. 显示调试消息，部署流程并点击 inject 按钮。
11. 调试窗口中将显示一条消息：

    ```bash
    3/23/2019, 9:56:53 AMnode: RM_Mini1
    msg : string[47]
    "Please tap the remote button within 30 seconds."
    ```

12. 将红外遥控器对准 RM 设备，按住所需按钮约 2 秒钟。调试窗口中将显示一个数字数组。例如：

    ```bash
    '38,0,132,3,19,18,19,18,19,18,19,17,20,54,20,54,20,54,19,18,19,18,19,18,19,17,20,17,20,17,20,54,20,17,19,18,19,18,19,18,19,17,20,17,20,54,20,17,20,54,19,55,19,54,20,54,20,54,19,55,19,0,6,6,150,146,20,54,20,54,20,54,19,18,19,18,19,18,19,17,20,17,20,54,20,54,19,55,19,18,19,17,20,17,20,17,20,17,20,17,20,54,19,18,19,18,19,18,19,17,20,17,20,17,20,54,19,18,19,55,19,54,20,54,20,54,20,54,19,55,19,0,6,6,150,146,20,54,20,54,19,55,19,18,19,17,20,17,20,17,20,17,20,54,19,55,19,54,20,17,20,17,20,17,20,17,20,17,19,18,19,55,19,17,20,17,20,17,20,17,20,17,19,18,19,55,19,18,19,54,20,54,20,54,19,55,19,54,20,54,20,0,6,5,150,146,20,54,20,54,20,54,19,18,19,18,19,18,19,17,20,17,20,54,20,54,19,55,19,18,19,17,20,17,20,17,20,17,20,17,20,54,19,18,19,18,19,18,19,17,20,17,20,17,20,54,19,18,19,55,19,54,20,54,20,54,19,55,19,54,20,0,6,6,149,147,20,54,19,55,19,54,20,17,20,17,20,17,20,17,20,17,19,55,19,54,20,54,20,17,20,17,20,17,19,18,19,18,19,18,19,54,20,17,20,17,20,17,20,17,19,18,19,18,19,54,20,17,20,54,20,54,20,54,19,...'
    ```

这就是我们需要再次发送以复现相同遥控器功能的代码。

### 使用 Node-RED 发送代码

1. 在我们之前创建的同一流程中拖入另一个 RM 节点。RM 节点默认应配置为之前创建的 RM 设备。
2. 在 Action 字段中，选择 - Set from msg.payload -。
3. 拖入一个 Inject 节点，并为其起一个与遥控器按钮功能相关的有意义的名称，例如 "TV On" 或 "TV Source"。
4. 拖入一个 template 节点并双击进行配置：

   ```bash
   Property: msg.payload
   Format: Mustache template
   Template: enter the following:
   '{
      "action" : "send",
      "data" : [ 38, 0, 34, 1, 40, 15, 40, 15 ] // Here you must enter the entire code from point 12 above, without the trailing "."
   }'
   In the Output as field, "select Parsed JSON".
   ```

5. 点击 Done。
6. 拖入一个 debug 节点并将其连接到 RM 节点的输出。
7. 将 Inject 节点连接到 Template 节点，再将 template 节点连接到 RM 节点。
8. 点击 Deploy 以激活流程，然后点击 inject 按钮。调试窗口应显示一条调试消息。例如：

   ```bash
   {"action":"send","data":   [38,0,152,0,0,1,39,148,19,18,18,19,18,55,19,18,18,19,18,19,18,19,18,55,18,56,18,19,18,55,18,19,18,56,18,18,19,55,18,19,18,19,18,18,18,56,18,19,18,18,19,55,18,56,18,18,19,18,18,19,18,19,18,55,19,18,18,19,18,19,18,19,18,18,18,19,18,19,18,55,19,55,18,19,18,19,18,18,19,18,18,56,18,19,18,18,19,55,18,56,18,18,19,18,18,19,18,19,18,19,18,18,19,18,18,56,18,55,18,19,18,19,18,19,18,18,19,55,18,19,18,55,19,18,18,56,18,19,18,18,19,18,18,19,18,19,18,19,18,18,18,56,18,0,13,5],"status":"OK"}
   ```

末尾的 "status" : "OK" 表示 Broadlink RM 设备已连接并已发送有效载荷。

现在您可以添加任意数量的 template 节点，每个节点包含一个特定的代码，并添加任何类型的输入节点来激活 template 并发送代码。

### 使用 broadlink_cli 获取代码

也可以使用 [python-broadlink](https://github.com/mjg59/python-broadlink) 项目中的 `broadlink_cli` 来获取代码。

首先使用发现功能找到您的 Broadlink 设备：

```bash
$ ./broadlink_discovery
Discovering...
###########################################
RM2
# broadlink_cli --type 0x2787 --host 192.168.1.137 --mac 34ea34b45d2c
Device file data (to be used with --device @filename in broadlink_cli) :
0x2787 192.168.1.137 34ea34b45d2c
temperature = 27.1
```

然后在 cli 命令中使用此信息。支持红外和射频学习。

#### 学习红外代码

使用 `--learn` 获取红外代码：

```bash
./broadlink_cli --learn --device "0x2787 192.168.1.137 34ea34b45d2c"
Learning...
```

按下遥控器上的按钮，您将获得代码：

```txt
260058000001219512131114113910141114111411141114103911391114103911391139103911391039113911141039111411391015103911141114113910141139111410391114110005250001274b11000c520001274b11000d05
Base64: b'JgBYAAABIZUSExEUETkQFBEUERQRFBEUEDkROREUEDkRORE5EDkRORA5ETkRFBA5ERQRORAVEDkRFBEUETkQFBE5ERQQOREUEQAFJQABJ0sRAAxSAAEnSxEADQU='
```

#### 学习射频代码

使用 `--rfscanlearn` 获取射频代码：

```bash
$ ./broadlink_cli --rfscanlearn --device "0x2787 192.168.1.137 34ea34b45d2c"
Learning RF Frequency, press and hold the button to learn...
```

按住遥控器上的一个按钮。

当您看到以下文本时，说明操作成功：
```txt
Found RF Frequency - 1 of 2!
You can now let go of the button
Press enter to continue...
```

如果尝试失败，您将看到错误：
```txt
RF Frequency not found
```
如果失败，您可能需要在 `Learning RF Frequency` 步骤期间持续按住按钮，因为某些遥控器在按住按钮时似乎不会持续发送信号。

成功后，请执行以下两个选项之一：

1. 要学习单次按键的射频代码，按回车键并按照提示操作：
    ```txt
    To complete learning, single press the button you want to learn
    ```
    短按该按钮，您将获得代码：
    ```txt
    Found RF Frequency - 2 of 2!
    b2002c0111211011211121112111212110112122101121112111202210211121112110221011211121112121102210112121111021112221101121211100017b10211111211121102111212210112121111121102111212210211121102210211111211121102122102111112121101121112122101121211000017c10211111211022102111212210112121111022102112202210211121102210221011211022102122102210112121101122102122101121211100017b10211111211121102210212210112122101121102210212210221021112110221011211121112121102210112121111121102122101121221000017b1121101121112111211121211110212210112111211121211121102210211121101121112111212111211011222110112111212111112121100005dc000000000000000000000000
    Base64: b'sgAsAREhEBEhESERIREhIRARISIQESERIREgIhAhESERIRAiEBEhESERISEQIhARISERECERIiEQESEhEQABexAhEREhESEQIREhIhARISERESEQIREhIhAhESEQIhAhEREhESEQISIQIRERISEQESERISIQESEhEAABfBAhEREhECIQIREhIhARISERECIQIRIgIhAhESEQIhAiEBEhECIQISIQIhARISEQESIQISIQESEhEQABexAhEREhESEQIhAhIhARISIQESEQIhAhIhAiECERIRAiEBEhESERISEQIhARISERESEQISIQESEiEAABexEhEBEhESERIREhIREQISIQESERIREhIREhECIQIREhEBEhESERISERIRARIiEQESERISERESEhEAAF3AAAAAAAAAAAAAAAAA=='
    ```

2. 要学习长按按钮的射频代码，按住您想学习的按钮 1-2 秒，然后立即按回车键。
    - 您将看到与上面短按相同的提示。您应该会看到它返回一个不同的 base64 代码。
    - 测试该 base64 代码，确保它执行的是按钮“长按”命令，而不是按钮“短按”命令。
    - 在按回车键扫描代码之前，可能需要反复尝试才能掌握正确的长按时机。

### 从其他项目转换代码

对于老旧或特殊的设备，另一种可能的方法是使用 LIRC 项目收集的数据来获取代码。

假设您的（或类似的）设备在以下数据库之一中：

- <https://sourceforge.net/p/lirc-remotes/code/ci/master/tree/>
- <https://github.com/probonopd/irdb/tree/master/>

您可以从 [irdb2broadlinkha](https://github.com/molexx/irdb2broadlinkha) 项目获取 `irdb2broadlinkha.sh`，并尝试将代码转换为适合 Home Assistant 的格式。

### 使用 Broadlink Manager 管理代码

一个基于 Docker 的图形界面，可用于学习、发送和生成红外及射频代码，可通过 [Broadlink Manager 项目](https://github.com/t0mer/broadlinkmanager-docker)获取

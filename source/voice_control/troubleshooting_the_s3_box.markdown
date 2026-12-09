---
title: "ESP32-S3-BOX-3 故障排除"
related:
  - docs: /voice_control/s3_box_voice_assistant/
    title: 创建 ESP32-S3-BOX-3 语音助手
  - url: https://esphome.io/projects/
    title: ESPHome 项目网站
---

本节提供 Espressif ESP32-S3-BOX-3 的故障排除步骤。

## 错误：无法连接到 Wi-Fi

### 症状

ESP32-S3-BOX-3 显示无法连接到 Wi-Fi 的消息。

### 解决方法

1. 首先，检查您的网络是否总体正常。
   1. 确保您的路由器已开启且在可达范围内。
   2. 确保您选择的 Wi-Fi 网络支持 2.4 GHz。ESP32-S3-BOX-3 不会出现在 5 GHz 网络上。

2. 下一步是确保您输入了正确的 Wi-Fi 密码。根据您是否安装了 ESPHome 应用，按照**选项 1**或**选项 2**中的步骤操作。
   - **选项 1**：您没有安装 ESPHome 应用，或者您有该应用但**没有**采用（adopt）ESP32-S3-BOX-3。如果设备显示为绿色，则表示未被采用。
      ![ESP32-S3-BOX-3 not adopted](/home-assistant/images/assist/esp32-not-adopted.png)
     1. 确保 USB 线已插入 ESP32-S3-BOX-3。
     2. 前往 [ESPHome 项目网站](https://esphome.io/projects/index.html)，选择**连接**按钮，然后选择**更改 Wi-Fi**。
   - **选项 2**：您已经安装了 ESPHome 应用，并在 ESPHome 仪表盘上采用了 ESP32-S3-BOX-3。
     1. 确保 USB 线已插入 ESP32-S3-BOX-3。
     2. 在 Home Assistant 中，前往 [**设置** > **应用** > **ESPHome**](https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome)，然后选择**打开 Web UI**。
     3. 在 **ESP32-S3-BOX-3** 应用上，选择编辑。
       ![ESP32-S3-BOX-3 open config file](/home-assistant/images/assist/esps32-s3-edit-config.png)
        - 结果：将打开一个编辑器，显示配置文件。
       ![ESP32-S3-BOX-3 edit config file](/home-assistant/images/assist/esp32-edit-wifi-credentials.png)
     4. 在 **wifi** 部分，检查它是否引用了 `secrets` 文件（包含 `!secret`）。
        如果不包含 **wifi** 部分，请输入以下部分：

        ```yaml
        wifi:
          ssid: !secret wifi_ssid
          password: !secret wifi_password
        ```

     5. 关闭编辑器，然后在概览中选择**密钥（Secrets）**。
        ![ESP32-S3-BOX-3 open config file](/home-assistant/images/assist/esp32-open-secrets.png)
     6. 输入您的 Wi-Fi 凭据。
        ![ESP32-S3-BOX-3 open config file](/home-assistant/images/assist/esp32-edit-secrets.png)

## 安装后 Wi-Fi 对话框从未显示

### 症状

安装向导从未显示连接 Wi-Fi 的对话框，而是直接返回到**安装语音助手**的界面。

### 解决方法

1. 断开连接 ESP32-S3-BOX-3 的 USB 线，然后重新连接。
2. 如果这没有帮助，请检查您使用的 USB 线是否仅支持供电而不传输数据。

## 错误：没有 Home Assistant

### 症状

ESP32-S3-BOX-3 显示没有 Home Assistant 的消息。

### 说明

此消息表示设备可以连接到 Wi-Fi，但无法与 Home Assistant 通信。

### 解决方法

1. 如果您在重启期间或更新运行时看到此消息，请等待重启或更新完成。
   - 在这种情况下，您无需执行任何操作。设备暂时停止通信是正常现象。
2. 确保您的设备与 Home Assistant 在同一网络上。
   - 如果您有带 VLAN 的复杂网络设置，请确保它在同一 VLAN 中。
3. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
   - 如果设备显示为**已发现**，请选择**添加**。
     ![ESP32-S3-BOX-3 open config file](/home-assistant/images/assist/esp32-discovered.png)
   - 如果未被发现，请选择[**添加集成** > **ESPHome**](https://my.home-assistant.io/redirect/config_flow_start/?domain=esphome)。
4. 如果您看到下面的界面，但列表中没有 ESP32-S3-BOX-3，请选择**设置另一个 ESPHome 实例**。

   ![ESP32-S3-BOX-3 open config file](/home-assistant/images/assist/esp32-s3-box-not-discovered.png)
   - 前往您的路由器，找到您设备的 IP 地址或主机名，然后输入它。

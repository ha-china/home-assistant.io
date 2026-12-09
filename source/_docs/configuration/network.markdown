---
title: "网络"
description: "更改 Home Assistant 系统的网络设置，例如主机名、静态 IP 地址或其连接的 Wi-Fi 网络。"
related:
  - docs: /integrations/network/
    title: Network integration
  - docs: /integrations/http/
    title: HTTP integration
  - docs: /docs/configuration/remote/
    title: Remote access to Home Assistant
---

您可以在 {% my network title="**设置** > **系统** > **网络**" %} 下更改 Home Assistant 系统的主机名、IP 地址和 Wi-Fi 网络。这些设置仅在 {% term "Home Assistant Operating System" %} 上可用。

**网络**页面还包含 Home Assistant URL、网络适配器和 HTTP 服务器的设置。相关内容请参阅[远程访问 Home Assistant](/home-assistant/docs/configuration/remote/)、[Network 集成](/home-assistant/integrations/network/#auto-detection)和 [HTTP 集成](/home-assistant/integrations/http/#http-server-settings)。

更改主机名或 IP 地址后打开 Home Assistant 时，请保持地址的其余部分不变：`http://` 或 `https://`，以及端口（如果您的地址包含端口）。例如，`http://homeassistant.local:8123` 变为 `http://kitchen.local:8123`。

在 {% term "Home Assistant Container" %} 上，网络由您计算机的操作系统管理。要更改 IP 地址、Wi-Fi 网络或主机名，请使用该操作系统的设置。

## 更改主机名

主机名是您的系统在网络上的名称。默认情况下，它是 `homeassistant`，因此您可以通过 `homeassistant.local` 访问 Home Assistant。如果您有多个 Home Assistant 系统，请为每个系统设置不同的主机名，以避免主机名冲突。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。

### 更改主机名的步骤

1. 前往 {% my network title="**设置** > **系统** > **网络**" %}。
2. 在**主机名**部分，输入新名称，然后选择**保存**。
3. 重启系统。
   - 具体步骤请参阅[重启系统](/home-assistant/common-tasks/general/restarting/#rebooting-the-system)。
4. 使用新名称打开 Home Assistant。
   - 例如，如果新主机名是 `kitchen`，则地址中的 `homeassistant.local` 变为 `kitchen.local`。保持 `http://` 或 `https://` 以及端口不变。

## 设置静态 IP 地址

默认情况下，您的路由器会为 Home Assistant 分配一个 IP 地址。该地址可能会变化，例如在路由器重启之后。静态 IP 地址则不会变化。

除了设置静态 IP 地址，您还可以在路由器中为 Home Assistant 保留一个 IP 地址。这称为 DHCP 保留。这样路由器将始终分配相同的地址。具体步骤请参阅您的路由器文档。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。
- 您要使用的 IP 地址。请选择一个其他设备未使用、且不在路由器自动分配地址范围内的地址。
- 您路由器的 IP 地址，通常就是网关地址。

### 设置静态 IP 地址的步骤

1. 前往 {% my network title="**设置** > **系统** > **网络**" %}。
2. 在**配置网络接口**部分，选择您的网络接口对应的标签页，例如 `eth0`。
3. 展开 **IPv4**，然后选择**静态**。
   - 对于 IPv6 地址，请改为展开 **IPv6**。它使用**子网前缀**而不是**子网掩码**。
   - 要为该接口关闭某个 IP 版本，请选择**已禁用**。
4. 输入以下设置：
   - 在**IP 地址**下，输入您要使用的地址。要添加更多地址，请选择**添加地址**。
   - 在**子网掩码**下，输入您网络的子网掩码，例如 `255.255.255.0`。
   - 在**网关地址**下，输入您路由器的 IP 地址。
   - 在 **DNS 服务器**下，选择一个 DNS 服务器，或选择**自定义**并输入您路由器的 IP 地址。
5. 选择**保存**。
   - Home Assistant 会警告您可能会失去连接。
6. 使用新的 IP 地址打开 Home Assistant，并保持与之前相同的 `http://` 或 `https://` 以及端口。
   - 如果无法访问 Home Assistant，请参阅[更改网络设置后无法访问 Home Assistant](#symptom-i-cant-reach-home-assistant-after-changing-the-network-settings)。

## 连接到 Wi-Fi 网络

如果您的系统带有 Wi-Fi 适配器，Home Assistant 可以通过 Wi-Fi 而不是以太网线缆连接到您的网络。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。
- 一台带有 Wi-Fi 适配器的设备。
- 您 Wi-Fi 网络的名称和密码。

### 连接到 Wi-Fi 网络的步骤

1. 前往 {% my network title="**设置** > **系统** > **网络**" %}。
2. 在**配置网络接口**部分，选择您的 Wi-Fi 接口对应的标签页，例如 `wlan0`。
   - 如果没有 Wi-Fi 接口的标签页，说明 Home Assistant 未在您的设备上找到 Wi-Fi 适配器。
3. 展开 **Wi-Fi**，然后选择**搜索网络**。
4. 从列表中选择您的 Wi-Fi 网络。
5. 选择您网络的安全类型：**Open**、**WEP** 或 **WPA-PSK**，并输入 **Wi-Fi 密码**。
6. 选择**保存**。
   - Home Assistant 会警告您可能会失去连接。
7. 使用路由器分配给 Wi-Fi 接口的地址或主机名打开 Home Assistant，例如 `homeassistant.local`。保持 `http://` 或 `https://` 以及端口不变。
   - 如果无法访问 Home Assistant，请参阅[更改网络设置后无法访问 Home Assistant](#symptom-i-cant-reach-home-assistant-after-changing-the-network-settings)。

## 重置网络接口

如果您更改了网络接口的设置并想重新开始，可以将其重置。这会将 **IPv4** 和 **IPv6** 恢复为**自动**，移除 DNS 服务器，并忘记 Wi-Fi 网络。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。

### 重置网络接口的步骤

1. 前往 {% my network title="**设置** > **系统** > **网络**" %}。
2. 在**配置网络接口**部分，选择该网络接口对应的标签页。
3. 选择**重置配置**，然后选择**保存**。
   - 重置只有在您选择**保存**后才会生效。

## 从命令行更改网络设置

如果您无法在浏览器中访问 Home Assistant，可以在命令行上更改网络设置。在 {% term "Home Assistant Operating System" %} 上，将显示器和键盘连接到您的系统，或打开虚拟机的控制台。控制台会显示 `ha >` 提示符。

在 `ha >` 提示符下，您可以直接输入命令，无需先输入 `ha`。如果您使用的是 [SSH 应用](/home-assistant/common-tasks/os/#installing-and-using-the-ssh-app)的命令行，则每条命令都要以 `ha` 开头，例如 `ha network info`。

1. 要查找网络接口的名称，请输入 `network info`。
   - 接口名称因设备而异，例如 `eth0`、`end0` 或 `enp0s3`。在以下命令中，请将 `eth0` 和 `wlan0` 替换为您接口的名称。
2. 更改您需要的设置：
   - 要让路由器重新分配 IP 地址，请输入 `network update eth0 --ipv4-method auto`。
   - 要设置静态 IP 地址，请输入带有子网前缀的地址、您的网关和 DNS 服务器，例如：

     ```bash
     network update eth0 --ipv4-method static --ipv4-address 192.168.1.50/24 --ipv4-gateway 192.168.1.1 --ipv4-nameserver 192.168.1.1
     ```

   - 要连接到 Wi-Fi 网络，请先输入 `network scan wlan0` 查看附近的网络。然后，输入您网络的名称和密码，例如：

     ```bash
     network update wlan0 --wifi-mode infrastructure --wifi-ssid "MyWiFi" --wifi-auth wpa-psk --wifi-psk "password" --ipv4-method auto
     ```

   - 要更改主机名，请输入 `host options --hostname kitchen`。

## 故障排除

{% details "更改网络设置后无法访问 Home Assistant" %}

### 症状：更改网络设置后无法访问 Home Assistant

更改 IP 地址或 Wi-Fi 网络后，Home Assistant 无法再在浏览器中打开。

#### 描述

Home Assistant 现在使用不同的 IP 地址或网络，但您的浏览器仍在使用旧地址。如果新设置有误，例如地址不在您的网络范围内或 Wi-Fi 密码错误，Home Assistant 将完全无法连接到您的网络。

#### 解决方法

1. 在浏览器中尝试新地址或主机名，例如 `homeassistant.local`。
   - 如果您更改了主机名，请使用新名称，例如 `kitchen.local`。
   - 保持 `http://` 或 `https://` 以及端口（如果您的地址包含端口）不变。例如，`http://homeassistant.local:8123`。
2. 如果 Home Assistant 仍然无法打开，请将显示器和键盘连接到您的系统，或打开虚拟机的控制台。
3. 在 `ha >` 提示符下，让路由器重新分配 IP 地址。输入 `network update eth0 --ipv4-method auto`。
   - 将 `eth0` 替换为您接口的名称。要查找它，请输入 `network info`。
   - 如果您的系统仅通过 Wi-Fi 连接，请先连接以太网线缆。或者，使用[从命令行更改网络设置](#changing-network-settings-from-the-command-line)中的命令更正 Wi-Fi 设置。
4. 要查找路由器分配的地址，请输入 `network info`。
5. 使用该地址或主机名打开 Home Assistant。保持 `http://` 或 `https://` 以及端口不变。

{% enddetails %}

{% details "更改虚拟机的网络适配器后没有网络" %}

### 症状：更改虚拟机的网络适配器后没有网络

您在虚拟机中运行 {% term "Home Assistant Operating System" %}。更改其虚拟网络适配器的类型后，Home Assistant 没有网络访问。

#### 描述

新的网络适配器在虚拟机内部会获得不同的接口名称。已保存的网络设置不再匹配，因此虚拟机启动时没有网络访问。

#### 解决方法

1. 打开虚拟机的控制台。
2. 在 `ha >` 提示符下，输入 `login`。
   - 结果：您现在进入了操作系统的 shell。
3. 要移除已保存的网络设置并重启，请输入以下命令。
   - 这会移除所有网络接口的已保存设置，而不仅仅是更改的那个。这包括已保存的 Wi-Fi 网络和静态 IP 地址。重启后，需要重新设置它们。

   ```bash
   rm -r /mnt/overlay/etc/NetworkManager/system-connections
   reboot
   ```

   - 结果：Home Assistant OS 会在重启期间为新接口创建新的网络设置。您的路由器会自动分配 IP 地址。

{% enddetails %}

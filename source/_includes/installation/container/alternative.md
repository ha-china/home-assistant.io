### Synology NAS

搭载 DSM 的 Synology 现在通过 Container Manager 套件支持容器管理，让您无需命令行即可安装 Home Assistant。有关该套件的详细信息（包括兼容性信息，即您的 NAS 是否受支持），请参见 <https://www.synology.com/en-us/dsm/packages/ContainerManager>。
步骤如下：

- 使用 Synology 的套件中心安装 **Container Manager** 套件。
- 启动 Container Manager 应用并前往**注册表**部分。
- 在注册表页面中，搜索 `homeassistant/home-assistant` 并选择**下载**。选择 **stable** 标签。
- 等待映像拉取完成。
- 前往 Container Manager 应用的**映像**部分。
- 选择 `homeassistant/home-assistant` 映像并选择**运行**。
- 在**常规设置**页面上：
  - 选择您想要的容器名称（例如 `homeassistant`）。
  - 如果愿意，可设置**启用自动重新启动**。
  - 选择**下一步**。
- 在**高级设置**页面上：
  - 在**卷设置**部分，选择**添加文件夹**，然后选择现有文件夹或添加新文件夹（例如，在 `docker` 共享文件夹中，添加一个名为 `homeassistant` 的新文件夹，然后在该新文件夹中再添加另一个新文件夹 `config`），接着选择**选择**。然后将**装载路径**编辑为 `/config`，并将权限设置为**读/写**。这将配置 Home Assistant 存储配置和日志的位置。
  - 为确保 Home Assistant 显示正确的时区，请在**环境**部分选择**添加**按钮，在**变量**字段中添加 `TZ`，并在值中添加您的时区（例如 `Europe/London`）。时区可在[此处](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)找到。
  - 在**网络**部分，将网络下拉菜单设置为 `host`。
- 选择**下一步**。
- 确保已勾选**向导完成后运行此容器**，然后选择**完成**。
- 您在 Docker 中的 Home Assistant 现在应该已经运行，并将通过 Docker 主机上的 8123 端口提供 Web 界面（这将是您的 Synology NAS 的 IP 地址 - 例如 `http://192.168.1.10:8123`）。

如果您使用的是内置防火墙，还必须将 8123 端口添加到允许列表中。您可以在**控制面板** > **安全性**中找到该设置，然后进入**防火墙**标签页。在**防火墙配置文件**下拉框旁选择**编辑规则**。创建一条新规则，在端口处选择**自定义**并添加 8123。您可以根据需要编辑来源 IP，或将其保留为默认的**所有**。操作应保持为**允许**。

要使用 Z-Wave USB 棒进行 Z-Wave 控制，Home Assistant Docker 容器需要额外的配置才能访问该 USB 棒。虽然有多种方法可以实现这一点，但截至撰写本文时，授予访问权限的最小权限方式只能通过终端执行。请参阅此页面了解如何配置 Synology NAS 的终端访问：

<https://www.synology.com/en-global/knowledgebase/DSM/help/DSM/AdminCenter/system_terminal>


{% tip %}
[请参阅此页面了解如何通过 SSH 访问终端](https://www.synology.com/en-global/knowledgebase/DSM/tutorial/General_Setup/How_to_login_to_DSM_with_root_permission_via_SSH_Telnet)
{% endtip %}

请按以下方式调整以下终端命令：

- 将 `/PATH_TO_YOUR_CONFIG` 替换为指向您要存储配置的文件夹 - 请确保保留 `:/config` 部分
- 将 `/PATH_TO_YOUR_USB_STICK` 替换为与您的 USB 棒路径相匹配的路径（对于大多数 Synology 用户，例如 `/dev/ttyACM0`）
- 将 `Australia/Melbourne` 替换为[您的时区](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)

在终端中运行它。

```bash
sudo docker run --restart always -d --name homeassistant -v /PATH_TO_YOUR_CONFIG:/config --device=/PATH_TO_YOUR_USB_STICK -e TZ=Australia/Melbourne --net=host {{ site.installation.container }}:stable
```

通过[按照此处的说明操作。](/home-assistant/integrations/zwave_js)完成 Z-Wave 配置的其余部分。

注意：要在 Synology NAS 上的 Docker 中更新您的 Home Assistant，您只需执行以下操作：

- 前往 **Container Manager** 应用并转到**映像**部分。
- 在映像中找到 `homeassistant/home-assistant` 并选择**更新**。
- 等待系统消息/通知出现，提示下载已完成（没有进度条）。
- 转到**容器**部分。
- 如果您的容器正在运行，请将其停止。
- 右键单击它并选择**操作** > **重置**。您不会丢失任何数据，因为所有文件都存储在您的配置目录中。
- 再次启动容器 - 它随后将使用新的 Home Assistant 映像启动。

注意：要在 Synology NAS 中重启您的 Home Assistant，您只需执行以下操作：

- 前往 **Container Manager** 应用并转到**容器**部分。
- 右键单击它并选择**操作** > **重新启动**。

{% note %}

如果您想在 Synology Docker 上的 Home Assistant 中使用 USB 蓝牙适配器或 Z-Wave USB 棒，这些说明并不能正确配置容器以访问 USB 设备。要在您的 Synology Docker Home Assistant 上配置这些设备，您可以按照 Phil Hawthorne 在[此处](https://philhawthorne.com/installing-home-assistant-io-on-a-synology-diskstation-nas/)提供的说明操作。

{% endnote %}

### QNAP NAS

搭载 QTS 的 QNAP 支持 Docker，让您无需命令行即可使用 Docker 安装 Home Assistant。有关该套件的详细信息（包括兼容性信息，即您的 NAS 是否受支持），请参见 <https://www.qnap.com/solution/container_station/en/index.php>。

步骤如下：

- 在您的 Qnap NAS 上安装 **Container Station** 套件。
- 启动 Container Station 并转到**创建容器**部分。
- 在 Docker Hub 中搜索映像 `homeassistant/home-assistant` 并选择**安装**。
- 选择 **stable** 版本并选择**下一步**。
- 选择您想要的容器名称（例如 `homeassistant`）。
- 选择**高级设置**。
- 在**共享文件夹**中选择**来自主机的卷** > **添加**，然后选择现有文件夹或添加新文件夹。装载点必须为 `/config`，以便 Home Assistant 将其用于配置和日志。
- 在**网络**中，将网络模式选择为**主机**。
- 为确保 Home Assistant 显示正确的时区，请转到**环境**标签页并选择加号，然后添加 `variable` = `TZ` & `value` = `Europe/London`，并选择[您所在的正确时区](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)。
- 选择**创建**。
- 稍等片刻，直到您的 NAS 创建完该容器。
- 您在 Docker 中的 Home Assistant 现在应该已经运行，并将通过 Docker 主机上的 8123 端口提供 Web 界面（这将是您的 Qnap NAS 的 IP 地址 - 例如 `http://192.xxx.xxx.xxx:8123`）。

注意：要在 Qnap NAS 上的 Docker 中更新您的 Home Assistant，您只需删除容器和映像，然后重新执行上述步骤（不要删除 `config` 文件夹）。

### 社区说明

请注意，一些用户报告在搭载 Container Station 3 的 ARM 架构 QNAP 系统（例如 TS-233）上创建 Home Assistant 容器时遇到问题。一种可能的解决方法是基于 YAML 文件的 **Docker compose** 方法（参见 **Docker compose** 部分）。在 QNAP Container Station 3 的用户界面中，可以通过前往**应用程序**部分并选择**创建**来使用该方法。随后系统会提示您输入 YAML 代码，您可以复制 **Docker compose** 部分所示的代码。请注意，需要以两种方式修改此代码：首先，添加第一行，内容为 `version: '3'`；其次，将文本 `/PATH_TO_YOUR_CONFIG` 替换为您的 NAS 系统上的有效路径，例如 `/share/Container/HomeAssistant/config`。

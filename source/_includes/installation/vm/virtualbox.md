- title: VirtualBox
  content: |

    #### 创建虚拟机

    以下步骤使用 VirtualBox 基本模式（Basic Mode），它提供了一个简化向导，用于创建和配置虚拟机。

    1. 打开 VirtualBox，然后在工具栏上选择**新建**。
    2. 在**虚拟机名称和操作系统**步骤中，指定以下设置：
       - **名称**：输入 **Home Assistant**。
       - **虚拟机文件夹**：选择一个用于存储虚拟机文件的位置。
       - **ISO 镜像**：留空。
       - **操作系统**：选择 **Linux**。
       - **操作系统发行版**：选择 **Oracle Linux (64-bit)**。如果你使用搭载 Apple 芯片（M1、M2、M3 或 M4）的 Mac，还需要将**操作系统版本**设置为 **Oracle Linux (ARM 64-bit)**。
    3. 选择**下一步**。
    4. 在**指定虚拟硬件**步骤中，指定以下设置：
       - **基本内存**：设置为至少 **2048 MB**，即 2 GB。
       - **CPU 数量**：设置为至少 **2**。
       - **使用 EFI**：勾选此复选框，以使用 UEFI 代替传统 BIOS。Home Assistant 需要 UEFI 才能启动。
    5. 选择**下一步**。
    6. 在**虚拟硬盘**步骤中，选择**不添加虚拟硬盘**。
       - Home Assistant 将使用你在下一节中挂载的磁盘镜像。
       - 如果 VirtualBox 询问是否在没有硬盘的情况下继续，请选择**继续**。
    7. 在**摘要**步骤中，检查各项设置，然后选择**完成**。

    #### 挂载 Home Assistant 磁盘（VDI）

    配置虚拟机，使其使用你之前下载并解压的 Home Assistant 磁盘（VDI）。

    1. 在列表中选择你新建的 **Home Assistant** 虚拟机，然后在工具栏上选择**设置**。
    2. 前往**存储**部分。
    3. 在**控制器：SATA**（或**控制器：VirtioSCSI**）旁边，选择**添加硬盘**图标（带加号的蓝色磁盘）。
    4. 在出现的对话框中，选择**添加**按钮。
    5. 找到并选择已下载的 `.vdi` 文件。
    6. 选择**选择**以确认该文件。

    #### 配置网络

    1. 仍停留在**设置**窗口中，前往**网络**部分。
    2. 在**连接方式**中，将设置更改为**桥接网卡**。
    3. 在**名称**中，选择你用于访问互联网的网络适配器。Home Assistant 使用此适配器与网络中的其他设备进行通信。如果你的计算机使用 Wi-Fi，请选择你的 Wi-Fi 适配器。如果使用有线连接，请选择你的以太网适配器。
    4. 选择**确定**。

    #### 启用自动磁盘空间回收（可选）

    {% icon "mdi:alert-outline" %} 默认情况下，VirtualBox 不会从虚拟磁盘中回收未使用的磁盘空间。要为 Home Assistant VDI 启用自动磁盘收缩，请在主机上运行以下命令：

    ```bash
    VBoxManage storageattach <VM name> --storagectl "SATA" --port 0 --device 0 --nonrotational on --discard on
    ```

    注意：对于搭载 Apple 芯片的 Mac，请将 **SATA** 替换为 **VirtioSCSI**。

    有关此命令的更多信息，请参阅 [VBoxManage storageattach command](https://www.virtualbox.org/manual/ch08.html#vboxmanage-storageattach)。

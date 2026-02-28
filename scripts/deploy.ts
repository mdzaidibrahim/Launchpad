import { ethers } from "hardhat";

async function main() {
    const Factory = await ethers.getContractFactory("LaunchpadFactory");
    const factory = await Factory.deploy();
    await factory.waitForDeployment();
    console.log("LaunchpadFactory deployed to:", await factory.getAddress());
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});

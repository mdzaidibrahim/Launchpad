const hre = require("hardhat");

async function main() {
    const Factory = await hre.ethers.getContractFactory("LaunchpadFactory");
    const factory = await Factory.deploy();
    await factory.waitForDeployment();
    const address = await factory.getAddress();
    console.log("LaunchpadFactory deployed to:", address);
    console.log("Save this address! You need it in your .env.local file.");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});

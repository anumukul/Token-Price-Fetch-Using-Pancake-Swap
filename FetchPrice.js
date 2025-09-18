const ethers=require("ethers");

const {FactoryAddress,RouterAddress,fromAddress,toAddress}=require("./AddressList");
const {erc20ABI,factoryABI,pairABI,routerABI}=require("./ABIInfo");

const provider=new ethers.providers.JsonRpcProvider(
    "https://bsc-dataseed.bnbchain.org"


);

const factoryInstance=new ethers.Contract(
    FactoryAddress,
    factoryABI,
    provider,

);
const routerInstance=new ethers.Contract(
    RouterAddress,
    routerABI,
    provider,

);

const priceFetch=async (humanFormat)=>{

    const token1Instance=new ethers.Contract(
        fromAddress,
        erc20ABI,
        provider,

    )

    const token2Instance=new ethers.Contract(
        toAddress,
        erc20ABI,
        provider,

    )

    const decimal1=await token1Instance.decimals();
    const amountIn=ethers.utils.parseUnits(humanFormat,decimal1).toString();

    console.log(amountIn);

    const amountsOut=await routerInstance.getAmountsOut(amountIn,[
        fromAddress,
        toAddress
    ]);
    
    const amountsOutHumanFormat=ethers.utils.formatUnits(
        amountsOut[1].toString(),
        decimal1
    )
    console.log(amountsOutHumanFormat);


    



}   


humanFormat="100";



priceFetch(humanFormat);
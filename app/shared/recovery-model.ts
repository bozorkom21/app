// Local demo only. No phone number, account lookup, recovery token or SMS.
export const RECOVERY_SAMPLE_MASK="••• ••• ••••";
export type RecoverySelection={countryId:string;sampleSelected:boolean};
export function initialRecoverySelection(countryId:string):RecoverySelection{
 return {countryId,sampleSelected:false};
}
export function chooseRecoveryCountry(state:RecoverySelection,countryId:string,allowedCountryIds:readonly string[]):RecoverySelection{
 if(!allowedCountryIds.includes(countryId)||countryId===state.countryId)return state;
 return {countryId,sampleSelected:false};
}
export function selectRecoverySample(state:RecoverySelection,selected:boolean):RecoverySelection{
 return {...state,sampleSelected:selected};
}
export function validateRecoverySelection(state:RecoverySelection,allowedCountryIds:readonly string[]):string|null{
 if(!allowedCountryIds.includes(state.countryId))return "Choose an available country code.";
 if(state.sampleSelected!==true)return "Confirm that you are using the sample contact.";
 return null;
}

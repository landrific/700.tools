import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/src/components/ui/alert";

import "../style.css";
import "../ProductCard.css";

import {
  BarChart3,
  Star,
  BadgeCheck,
  MessagesSquare,
  Trophy,
  Newspaper,
  CheckCheck,
  Gem,
} from "lucide-react";

export default function Contact() {
  return (
    <>
      <div className="w-full flex justify-center items-center" style={{ marginTop: '10px' }}>
        <div className="w-full max-w-md">
        <div style={{marginBottom:'8px'}}>
            <Alert>
            <Newspaper className="h-4 w-4" />
              <AlertTitle>Newsletter</AlertTitle>
              <AlertDescription>
                {"Maximize Visibility: Feature Your Tool in Our Weekly Newsletter!"}
              </AlertDescription>
            </Alert>
          </div>

          <div style={{marginBottom:'8px'}}>
            <Alert>
              <BadgeCheck className="h-4 w-4" />
              <AlertTitle>Verified Badge</AlertTitle>
              <AlertDescription>
              {"Earn the trusted Verified Badge for founders with a proven track record."}
              </AlertDescription>
            </Alert>
          </div>

          <div style={{marginBottom:'8px'}}>
            <Alert>
            <Gem className="h-4 w-4" />
              <AlertTitle>Promoted</AlertTitle>
              <AlertDescription>
              {"Advertise your tool and increase visibility with placements in various spaces."}
              </AlertDescription>
            </Alert>
          </div>

          <div style={{marginBottom:'8px'}}>
            <Alert>
              <BarChart3 className="h-4 w-4" />
              <AlertTitle>Analytics</AlertTitle>
              <AlertDescription>
                {"Gain full insights into your tool's performance with advanced analytics."}
              </AlertDescription>
            </Alert>
          </div>

          <div style={{marginBottom:'8px'}}>
            <Alert>
              <Star className="h-4 w-4" />
              <AlertTitle>Reviews</AlertTitle>
              <AlertDescription>
              {"Collect valuable feedback and reviews to showcase stars on your tool."}
              </AlertDescription>
            </Alert>
          </div>

          
          <div  style={{marginBottom:'8px'}}>
            <Alert>
              <MessagesSquare className="h-4 w-4" />
              <AlertTitle>Chatfolks</AlertTitle>
              <AlertDescription>
              {"Connect, collaborate, and buy/sell tools in a dedicated space for founders."}
              </AlertDescription>
            </Alert>
          </div>

        

          <div style={{marginBottom:'8px'}}>
            <Alert>
              <Trophy className="h-4 w-4" />
              <AlertTitle>Product Of The Week</AlertTitle>
              <AlertDescription>
              {"Showcase your tool as the best of the week based on performance metrics like views, clicks, and ratings."}
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </>
  );
}

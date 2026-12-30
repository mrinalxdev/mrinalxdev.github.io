import { Figure, Note } from "../../components/article-ui.jsx";
import { Link } from "react-router-dom";

export const meta = {
  title: "A handbook on AWS cost optimizations",
  slug: "aws",
  date: "2026-11-19",
  description:
    "Every backend developer should carry their own AWS handbook with them.",
  tags: ["technical", "architecture"],
};

export const sections = [
  {
    id: "my-goto-optimizations",
    label: "My goto optimizations",
    level: 2,
  },
  {
    id: "diving-a-little-more-deeper",
    label: "Diving a little more deeper",
    level: 2,
  },
  {
    id: "right-sizing-matters-a-lot",
    label: "Right Sizing matters a lot",
    level: 2,
  },
];

export const notes = [
  {
    id: "ec2",
    index: 1,
    text: "EC2 (Elastic Compute Cloud) is Amazon's rented virtual server — you pick a machine size, pay per hour, and keep it running.",
  },
  {
    id: "savings-plans",
    index: 2,
    text: "A Savings Plan is a commitment to a steady amount of compute for 1–3 years in exchange for a discount over on-demand prices. Good coverage means most of your bill is committed that way, rather than at full price.",
  },
  {
    id: "cloudwatch",
    index: 3,
    text: "CloudWatch is AWS's metrics and logs service. Every custom metric and every log group you keep storing quietly adds to the bill.",
  },
  {
    id: "trusted-advisor",
    index: 4,
    text: "Trusted Advisor is the automated checker in the AWS console. Useful as a first pass, but it flags plenty that does not apply to you.",
  },
  {
    id: "alb",
    index: 5,
    text: 'An ALB (Application Load Balancer) routes HTTP/HTTPS by path and host. The older, generic name "ELB" now covers the whole load-balancer family; the original is the Classic Load Balancer.',
  },
];

export default function AwsArticle() {
  return (
    <>
      <Figure
        src="/assets/aws/twitter.jpeg"
        alt="A depiction of multiple servers of Amazon Web Services all over the world"
      />

      <p>
        So last week I wrote a tweet in which I said every backend engineer out
        there should carry an AWS optimization handbook which they wrote all
        along their experience with AWS costings because it is very usual to
        companies who are migrating to AWS and rapidly seeing extremely large
        bills. So, here is my cost optimization handbook which I carry with me
        everytime I am working with AWS or EC2
        <Note id="ec2" /> instances..
      </p>

      <h2 id="my-goto-optimizations">My goto optimizations</h2>

      <p>
        Firstly know what's running in the accounts enforce tagging and talk to
        teams who spin up the workloads then standardize to a limited number of
        SKUs across the most popular services and acheive high reservation and
        savings plan
        <Note id="savings-plans" /> coverage for these.{" "}
        <strong>Take the trash out</strong> always look for abandoned orphaned
        resources, push team to upgrade their stuff to avoid extended support
        fees
      </p>

      <p>
        before you start optimizing anything actually look at where the money is
        going all though it sounds very much obious but from personal experience
        I have spent weeks trying to squeeze savings out of EC2 when that wasn't
        even the problem my advice would by to start{" "}
        <strong>with visibility</strong> mostly the surprises are always in the
        services you aren't watching. Also if you are working somewhere which is
        super early but still coming up with decent scale then ask yourself if
        you even need full AWS. Sometimes Render, Fly or similar platforms are
        cheaper and simpler.
      </p>

      <h2 id="diving-a-little-more-deeper">Diving a little more deeper</h2>

      <p>
        In an organization where I worked I was fortunately skilled enough to
        cut down some costs on their infrastructure bill from $5,933 to {"<"}{" "}
        $1k which was something I am very much proud of till this day :D ...
        Some of these might be obvious but they clearly weren't to my
        predecessor.
      </p>

      <Figure
        src="/assets/aws/architecture-light.gif"
        alt="A decent architecture that can cost optimized really quickly"
      />

      <p>
        before any tools the first thing to see in the bill details and perhaps
        look around in cloudwatch
        <Note id="cloudwatch" /> metrics is what are the items that are getting
        billed the highest in your infrastructure ?? like EC2 is doing what,
        running instances ?? volumes or the amis or is it the snapshots do
        exactly similar with s3, is it storage or something else..
      </p>

      <p>
        list of things which unnecessarily costs and ups your bill exactly for
        no reason ... custom AMIs, EBS snapshots, the "never expire" cloudwatch
        log groups while working I found soo much of our old CloudWatch group
        data provided no value at all, why pay for worthlless data ?? Always set
        log retention policies and they police themselves.
      </p>

      <p>
        I wrote my own tool for listing all our servers, databases and caches
        etc. across all regions and accounts. Ofc this isn't nearly as fully
        featured as something like Netflix uses, but the bit I used most was
        simply being able to list resources by cost and continually attcking the
        mot expensive. The TrustAdvisor
        <Note id="trusted-advisor" /> in the AWS console wasn't nearly as useful
        as you might like, it throws up quite a lot of false positives.
      </p>

      <p>
        Please <strong>Question everything</strong> ... I found servers that had
        been running for 2 years waiting for someone to install something
        usefull on them. I took some time pretty much every day to look over the
        list of servers, database, cacches and ask about anything I didn't
        recognize.{" "}
        <strong>
          Cost optimization is more of a ownership than just tooling
        </strong>
        , someone has to look at the bill regularly and ask "whyy did we pay soo
        much for this ??" then get specific and ask more detailed questions like
        <br />
        why does this need that much RAM?? was it sized for real load or for a
        guess 18 months ago ??, do we need this data in 1, 3 or 6 months? If
        not, a lifecycle rule moves it to cheaper storage or deletes it ...
      </p>

      <h2 id="right-sizing-matters-a-lot">Right Sizing matters a lot</h2>

      <p>
        Most of the servers which had been created by hand as m3.large, simply
        because "felt righ" for a production server and when checked at the CPU
        and RAM usage most of the applications ran happily on a small instance.
        Take some time out and try to locate most of your apps on the same
        instance here docker would make that job way lot easier than your think.
        Particularly for internal apps where it doesn't need to scale
        independently and could tolerate a little downtime if things went wrong.
      </p>

      <p>
        <strong>ALBs is greater than ELBs</strong>
        <Note id="alb" /> as it offers a lot of flexibility over the classic one
        (okkay you might ask but when to choose what ??) if unsure you most
        likely need an ALB for http/https and NLB for tcp or tcp-with-ssl or
        UDP. ELB if you need something that it offers that isn't covered by the
        other two ... <strong>some note on this load balancers by aws</strong>{" "}
        ELB is an older term and nowadays it just refers to the whole family of
        load balancers What we used to call an ELB is now called a 'Classic Load
        Balancer' used for legacy stuff that has yet to be moved over to one of
        the newer ones. Confusing? Yes, it is. It should also be mentioned there
        is another type of load balancer, the Gateway load balancer, but this
        would only be used to integrate a virtual network appliance, such as an
        Intrusion Detection System (IDS)
      </p>

      <Figure
        src="/assets/aws/cost-arch-light.gif"
        alt="some cost optimization visualization"
      />

      <p>
        there will come a time where you have to rewrite some of your small apps
        as lambdas ... (I did a blog on that topic too{" "}
        <Link to="/blog/serverless">serverless 101</Link>) particularly those
        that simply involved receiving a http request and putting data into a
        database somewhere
      </p>

      <p>
        <strong>Also some quick notes on automating stuffs</strong> any staging
        or test environments that were kept running were put on a schedule to
        turn off outside office hours. automate your provision servers with
        cloudformation
      </p>

      <p>hope you had a great time learning new stuff from this handbook :D</p>
    </>
  );
}
